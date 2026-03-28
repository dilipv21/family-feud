# 🎮 Family Feud – Multiplayer Web App

A real-time multiplayer Family Feud game built with Node.js + Socket.io.

---

## How to Play

| Role | URL | Device |
|------|-----|--------|
| **Host** | `/host.html` | Your phone or laptop |
| **Display** | `/display.html` | TV / Projector |
| **Players** | `/` (enter room code) | Everyone's phones |

### Game Flow
1. Host opens `/host.html` → gets a room code
2. Display opens `/display.html` → enters the room code
3. Players open the app URL → enter code, name, and team
4. Host clicks **Start Game** (need at least 2 teams)
5. A question appears — players race to hit **BUZZ!**
6. Host reveals answers one by one (click them in the host panel)
7. Host marks **✗ Strike** when the player gets one wrong
8. 3 strikes = **Steal** opportunity for another team
9. Host clicks **Next Question** to advance
10. After all questions, highest score wins!

---

## Deploy to Railway (Free)

### Step 1 – Push to GitHub
```bash
cd family-feud
git init
git add .
git commit -m "Initial Family Feud app"
git remote add origin https://github.com/YOUR_USERNAME/family-feud.git
git push -u origin main
```

### Step 2 – Deploy on Railway
1. Go to [railway.app](https://railway.app) and sign in with GitHub
2. Click **New Project → Deploy from GitHub repo**
3. Select your `family-feud` repository
4. Railway auto-detects Node.js and runs `npm start`
5. Click **Generate Domain** to get your public URL
6. Share the URL with players! 🎉

---

## Run Locally

```bash
npm install
npm start
# Open http://localhost:3000
```

For development with auto-reload:
```bash
npm run dev
```

---

## Features
- ✅ Real-time multiplayer via Socket.io
- ✅ Room codes — players join from any device
- ✅ 3+ teams supported
- ✅ 20 built-in survey questions (shuffled each game)
- ✅ Host can add custom questions
- ✅ Steal mechanic (3 strikes → other team gets one guess)
- ✅ Live scoreboard on all devices
- ✅ Big screen display board for TV/projector
- ✅ Clean, modern UI

---

## File Structure

```
family-feud/
├── server.js          # Node.js + Socket.io server
├── package.json
├── data/
│   └── questions.js   # Built-in question bank (20 questions)
└── public/
    ├── index.html     # Landing page (join game)
    ├── host.html      # Host control panel
    ├── display.html   # Game board (big screen)
    └── player.html    # Player buzz-in view
```
