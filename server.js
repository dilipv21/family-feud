const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
const allQuestions = require('./data/questions');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// ─── In-memory game state ───────────────────────────────────────────────────
const rooms = {};

function generateCode() {
  return Math.random().toString(36).substring(2, 7).toUpperCase();
}

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function createRoom(customQuestions = []) {
  const code = generateCode();
  const questionPool = shuffleArray([...allQuestions, ...customQuestions]).slice(0, 10);
  rooms[code] = {
    code,
    host: null,
    display: null,
    players: {},           // socketId -> { name, team, socketId }
    teams: {},             // teamName -> { name, color, score }
    questions: questionPool,
    currentQuestionIndex: 0,
    currentQuestion: null,
    revealedAnswers: [],
    strikes: 0,
    activTeam: null,
    buzzedPlayer: null,
    phase: 'lobby',        // lobby | buzzing | answering | steal | roundOver | gameOver
    stealTeam: null,
    stealUsed: false,
    customQuestions: []
  };
  return code;
}

function getPublicRoom(room) {
  return {
    code: room.code,
    teams: room.teams,
    players: Object.values(room.players).map(p => ({ name: p.name, team: p.team })),
    phase: room.phase,
    currentQuestion: room.phase !== 'lobby' ? room.currentQuestion?.question : null,
    revealedAnswers: room.revealedAnswers,
    strikes: room.strikes,
    activeTeam: room.activTeam,
    buzzedPlayer: room.buzzedPlayer,
    stealTeam: room.stealTeam,
    stealUsed: room.stealUsed,
    currentQuestionIndex: room.currentQuestionIndex,
    totalQuestions: room.questions.length
  };
}

function broadcastRoom(code) {
  const room = rooms[code];
  if (!room) return;
  io.to(code).emit('room-update', getPublicRoom(room));
}

function broadcastHostData(code) {
  const room = rooms[code];
  if (!room || !room.host) return;
  io.to(room.host).emit('host-data', {
    ...getPublicRoom(room),
    allAnswers: room.currentQuestion ? room.currentQuestion.answers : [],
  });
}

// ─── Socket.io ──────────────────────────────────────────────────────────────
io.on('connection', (socket) => {
  console.log(`Connected: ${socket.id}`);

  // HOST: create room
  socket.on('create-room', ({ customQuestions } = {}) => {
    const code = createRoom(customQuestions || []);
    rooms[code].host = socket.id;
    socket.join(code);
    socket.roomCode = code;
    socket.role = 'host';
    socket.emit('room-created', { code });
    broadcastHostData(code);
    console.log(`Room created: ${code}`);
  });

  // DISPLAY: register as the display screen
  socket.on('join-display', ({ code }) => {
    const room = rooms[code];
    if (!room) return socket.emit('error', { message: 'Room not found.' });
    room.display = socket.id;
    socket.join(code);
    socket.roomCode = code;
    socket.role = 'display';
    socket.emit('joined', { role: 'display', code });
    broadcastRoom(code);
  });

  // PLAYER: join room
  socket.on('join-room', ({ code, name, team }) => {
    const room = rooms[code];
    if (!room) return socket.emit('error', { message: 'Room not found.' });
    if (room.phase !== 'lobby') return socket.emit('error', { message: 'Game already started.' });

    // Create team if it doesn't exist
    if (!room.teams[team]) {
      const colors = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c'];
      const usedColors = Object.values(room.teams).map(t => t.color);
      const color = colors.find(c => !usedColors.includes(c)) || colors[0];
      room.teams[team] = { name: team, color, score: 0 };
    }

    room.players[socket.id] = { name, team, socketId: socket.id };
    socket.join(code);
    socket.roomCode = code;
    socket.role = 'player';
    socket.playerName = name;
    socket.playerTeam = team;

    socket.emit('joined', { role: 'player', code, name, team });
    broadcastRoom(code);
    broadcastHostData(code);
    console.log(`${name} (${team}) joined room ${code}`);
  });

  // HOST: start game
  socket.on('start-game', () => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room || socket.id !== room.host) return;
    if (Object.keys(room.teams).length < 2) {
      return socket.emit('error', { message: 'Need at least 2 teams to start.' });
    }

    room.currentQuestionIndex = 0;
    room.currentQuestion = room.questions[0];
    room.revealedAnswers = [];
    room.strikes = 0;
    room.activTeam = null;
    room.buzzedPlayer = null;
    room.phase = 'buzzing';
    room.stealTeam = null;
    room.stealUsed = false;

    broadcastRoom(code);
    broadcastHostData(code);
    io.to(code).emit('question-start', {
      question: room.currentQuestion.question,
      totalAnswers: room.currentQuestion.answers.length
    });
  });

  // PLAYER: buzz in
  socket.on('buzz-in', () => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room || room.phase !== 'buzzing') return;
    if (room.buzzedPlayer) return; // already buzzed

    room.buzzedPlayer = { name: socket.playerName, team: socket.playerTeam };
    room.activTeam = socket.playerTeam;
    room.phase = 'answering';

    broadcastRoom(code);
    broadcastHostData(code);
    io.to(code).emit('buzzed-in', { player: socket.playerName, team: socket.playerTeam });
  });

  // HOST: reveal an answer
  socket.on('reveal-answer', ({ answerIndex }) => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room || socket.id !== room.host) return;
    if (!room.currentQuestion) return;

    const answer = room.currentQuestion.answers[answerIndex];
    if (!answer) return;
    if (room.revealedAnswers.includes(answerIndex)) return;

    room.revealedAnswers.push(answerIndex);

    // Add points to active team
    if (room.activTeam && room.teams[room.activTeam]) {
      room.teams[room.activTeam].score += answer.points;
    }

    // Check if all answers revealed
    const allRevealed = room.revealedAnswers.length === room.currentQuestion.answers.length;

    broadcastRoom(code);
    broadcastHostData(code);
    io.to(code).emit('answer-revealed', {
      answerIndex,
      answer: answer.text,
      points: answer.points,
      allRevealed
    });
  });

  // HOST: add a strike
  socket.on('add-strike', () => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room || socket.id !== room.host) return;

    room.strikes = Math.min(room.strikes + 1, 3);
    io.to(code).emit('strike-added', { strikes: room.strikes });

    if (room.strikes >= 3 && !room.stealUsed) {
      // Offer steal to another team
      const teamNames = Object.keys(room.teams);
      const otherTeams = teamNames.filter(t => t !== room.activTeam);
      if (otherTeams.length > 0) {
        room.phase = 'steal';
        room.stealTeam = otherTeams[0]; // first other team gets steal
        room.stealUsed = true;
        broadcastRoom(code);
        broadcastHostData(code);
        io.to(code).emit('steal-opportunity', { team: room.stealTeam });
      } else {
        endRound(code);
      }
    } else {
      broadcastRoom(code);
      broadcastHostData(code);
    }
  });

  // HOST: pass (no buzz / wrong answer) - open buzzing again
  socket.on('open-buzzing', () => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room || socket.id !== room.host) return;
    room.phase = 'buzzing';
    room.buzzedPlayer = null;
    broadcastRoom(code);
    broadcastHostData(code);
  });

  // HOST: set which team is stealing
  socket.on('set-steal-team', ({ team }) => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room || socket.id !== room.host) return;
    room.stealTeam = team;
    broadcastRoom(code);
    broadcastHostData(code);
  });

  // HOST: steal correct - give points to steal team
  socket.on('steal-correct', () => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room || socket.id !== room.host) return;

    // Give all unrevealed answer points to steal team
    if (room.stealTeam && room.teams[room.stealTeam]) {
      const unrevealedPoints = room.currentQuestion.answers.reduce((sum, ans, i) => {
        return room.revealedAnswers.includes(i) ? sum : sum + ans.points;
      }, 0);
      room.teams[room.stealTeam].score += unrevealedPoints;
      room.activTeam = room.stealTeam;
    }

    io.to(code).emit('steal-result', { success: true, team: room.stealTeam });
    endRound(code);
  });

  // HOST: steal wrong - end round
  socket.on('steal-wrong', () => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room || socket.id !== room.host) return;
    io.to(code).emit('steal-result', { success: false, team: room.stealTeam });
    endRound(code);
  });

  // HOST: next question
  socket.on('next-question', () => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room || socket.id !== room.host) return;

    room.currentQuestionIndex++;
    if (room.currentQuestionIndex >= room.questions.length) {
      room.phase = 'gameOver';
      const winner = getWinner(room);
      broadcastRoom(code);
      broadcastHostData(code);
      io.to(code).emit('game-over', { teams: room.teams, winner });
      return;
    }

    room.currentQuestion = room.questions[room.currentQuestionIndex];
    room.revealedAnswers = [];
    room.strikes = 0;
    room.activTeam = null;
    room.buzzedPlayer = null;
    room.phase = 'buzzing';
    room.stealTeam = null;
    room.stealUsed = false;

    broadcastRoom(code);
    broadcastHostData(code);
    io.to(code).emit('question-start', {
      question: room.currentQuestion.question,
      totalAnswers: room.currentQuestion.answers.length,
      questionNumber: room.currentQuestionIndex + 1
    });
  });

  // HOST: add custom question
  socket.on('add-custom-question', ({ question, answers }) => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room || socket.id !== room.host) return;
    room.customQuestions.push({ question, answers, id: Date.now() });
    socket.emit('custom-question-added', { success: true });
  });

  // HOST: reset game
  socket.on('reset-game', () => {
    const code = socket.roomCode;
    const room = rooms[code];
    if (!room || socket.id !== room.host) return;
    const questionPool = shuffleArray([...allQuestions, ...room.customQuestions]).slice(0, 10);
    room.questions = questionPool;
    room.currentQuestionIndex = 0;
    room.currentQuestion = null;
    room.revealedAnswers = [];
    room.strikes = 0;
    room.activTeam = null;
    room.buzzedPlayer = null;
    room.phase = 'lobby';
    room.stealTeam = null;
    room.stealUsed = false;
    Object.values(room.teams).forEach(t => t.score = 0);
    broadcastRoom(code);
    broadcastHostData(code);
  });

  socket.on('disconnect', () => {
    const code = socket.roomCode;
    if (!code || !rooms[code]) return;
    const room = rooms[code];

    if (socket.role === 'player') {
      delete room.players[socket.id];
      broadcastRoom(code);
      broadcastHostData(code);
    } else if (socket.role === 'host') {
      io.to(code).emit('host-disconnected');
    }
    console.log(`Disconnected: ${socket.id} (${socket.role}) from ${code}`);
  });
});

// ─── Helpers ────────────────────────────────────────────────────────────────
function endRound(code) {
  const room = rooms[code];
  room.phase = 'roundOver';
  broadcastRoom(code);
  broadcastHostData(code);
  io.to(code).emit('round-over', { teams: room.teams });
}

function getWinner(room) {
  let winner = null;
  let maxScore = -1;
  Object.values(room.teams).forEach(t => {
    if (t.score > maxScore) {
      maxScore = t.score;
      winner = t.name;
    }
  });
  return winner;
}

// ─── Start server ────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🎮 Family Feud running at http://localhost:${PORT}`);
});
