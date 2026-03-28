const questions = [
  {
    id: 1,
    question: "Name something people do to relax after a long day.",
    answers: [
      { text: "Watch TV", points: 38 },
      { text: "Take a bath/shower", points: 22 },
      { text: "Read a book", points: 14 },
      { text: "Exercise", points: 10 },
      { text: "Listen to music", points: 8 },
      { text: "Sleep/nap", points: 8 }
    ]
  },
  {
    id: 2,
    question: "Name something you find in a kitchen.",
    answers: [
      { text: "Refrigerator", points: 35 },
      { text: "Stove/Oven", points: 28 },
      { text: "Sink", points: 15 },
      { text: "Microwave", points: 12 },
      { text: "Dishes/Plates", points: 10 }
    ]
  },
  {
    id: 3,
    question: "Name a reason someone might be late to work.",
    answers: [
      { text: "Traffic", points: 42 },
      { text: "Overslept", points: 30 },
      { text: "Car trouble", points: 12 },
      { text: "Bad weather", points: 9 },
      { text: "Couldn't find parking", points: 7 }
    ]
  },
  {
    id: 4,
    question: "Name something people buy at a gas station.",
    answers: [
      { text: "Gas/Fuel", points: 45 },
      { text: "Snacks/Chips", points: 20 },
      { text: "Coffee", points: 15 },
      { text: "Drinks/Soda", points: 12 },
      { text: "Lottery tickets", points: 8 }
    ]
  },
  {
    id: 5,
    question: "Name a popular vacation destination.",
    answers: [
      { text: "Beach/Hawaii", points: 38 },
      { text: "Disney World/Disneyland", points: 25 },
      { text: "Las Vegas", points: 18 },
      { text: "New York City", points: 12 },
      { text: "Paris", points: 7 }
    ]
  },
  {
    id: 6,
    question: "Name something people do on their birthday.",
    answers: [
      { text: "Go out to eat", points: 35 },
      { text: "Have a party", points: 28 },
      { text: "Get presents/gifts", points: 18 },
      { text: "Eat cake", points: 12 },
      { text: "Go on a trip", points: 7 }
    ]
  },
  {
    id: 7,
    question: "Name something you do before going to bed.",
    answers: [
      { text: "Brush teeth", points: 40 },
      { text: "Check phone", points: 22 },
      { text: "Wash face", points: 16 },
      { text: "Read", points: 12 },
      { text: "Set alarm", points: 10 }
    ]
  },
  {
    id: 8,
    question: "Name a sport kids play in school.",
    answers: [
      { text: "Basketball", points: 35 },
      { text: "Soccer", points: 28 },
      { text: "Baseball", points: 18 },
      { text: "Football", points: 12 },
      { text: "Volleyball", points: 7 }
    ]
  },
  {
    id: 9,
    question: "Name something people argue about in a relationship.",
    answers: [
      { text: "Money", points: 38 },
      { text: "Chores/Housework", points: 24 },
      { text: "Where to eat", points: 18 },
      { text: "Time spent together", points: 12 },
      { text: "In-laws/Family", points: 8 }
    ]
  },
  {
    id: 10,
    question: "Name a reason someone calls in sick to work.",
    answers: [
      { text: "They're not really sick", points: 35 },
      { text: "Headache", points: 22 },
      { text: "Stomach problems", points: 18 },
      { text: "Fever/Flu", points: 15 },
      { text: "Mental health day", points: 10 }
    ]
  },
  {
    id: 11,
    question: "Name something you might see at a BBQ.",
    answers: [
      { text: "Hamburgers/Hot dogs", points: 40 },
      { text: "Beer/Drinks", points: 22 },
      { text: "Corn on the cob", points: 16 },
      { text: "Potato salad", points: 12 },
      { text: "Watermelon", points: 10 }
    ]
  },
  {
    id: 12,
    question: "Name something people do on their phone all day.",
    answers: [
      { text: "Scroll social media", points: 42 },
      { text: "Text/Message", points: 28 },
      { text: "Watch videos", points: 16 },
      { text: "Play games", points: 10 },
      { text: "Browse the internet", points: 4 }
    ]
  },
  {
    id: 13,
    question: "Name a popular fast food restaurant.",
    answers: [
      { text: "McDonald's", points: 45 },
      { text: "Chick-fil-A", points: 20 },
      { text: "Burger King", points: 15 },
      { text: "Wendy's", points: 12 },
      { text: "Taco Bell", points: 8 }
    ]
  },
  {
    id: 14,
    question: "Name something you would find in a school backpack.",
    answers: [
      { text: "Books/Notebooks", points: 38 },
      { text: "Pencils/Pens", points: 28 },
      { text: "Phone", points: 16 },
      { text: "Lunch/Snacks", points: 12 },
      { text: "Laptop/Tablet", points: 6 }
    ]
  },
  {
    id: 15,
    question: "Name something that gets better with age.",
    answers: [
      { text: "Wine", points: 42 },
      { text: "Cheese", points: 25 },
      { text: "Whiskey/Bourbon", points: 16 },
      { text: "People/Wisdom", points: 11 },
      { text: "Antiques/Furniture", points: 6 }
    ]
  },
  {
    id: 16,
    question: "Name a gift you'd give for Mother's Day.",
    answers: [
      { text: "Flowers", points: 38 },
      { text: "Card", points: 22 },
      { text: "Dinner/Restaurant", points: 18 },
      { text: "Jewelry", points: 14 },
      { text: "Spa/Massage", points: 8 }
    ]
  },
  {
    id: 17,
    question: "Name something people do at the gym.",
    answers: [
      { text: "Lift weights", points: 35 },
      { text: "Run on treadmill", points: 28 },
      { text: "Take classes/Yoga", points: 18 },
      { text: "Ride a bike", points: 12 },
      { text: "Swim", points: 7 }
    ]
  },
  {
    id: 18,
    question: "Name something that wakes you up in the morning.",
    answers: [
      { text: "Alarm clock", points: 45 },
      { text: "Coffee/Smell of coffee", points: 22 },
      { text: "Kids/Pets", points: 16 },
      { text: "Sunlight", points: 10 },
      { text: "Noise/Neighbor", points: 7 }
    ]
  },
  {
    id: 19,
    question: "Name something people spend too much money on.",
    answers: [
      { text: "Clothes/Shopping", points: 32 },
      { text: "Food/Eating out", points: 28 },
      { text: "Coffee/Starbucks", points: 18 },
      { text: "Electronics/Gadgets", points: 14 },
      { text: "Entertainment", points: 8 }
    ]
  },
  {
    id: 20,
    question: "Name a holiday people look forward to most.",
    answers: [
      { text: "Christmas", points: 50 },
      { text: "Thanksgiving", points: 20 },
      { text: "Halloween", points: 14 },
      { text: "Fourth of July", points: 10 },
      { text: "New Year's Eve", points: 6 }
    ]
  },
  // ── Funny & Weird ──────────────────────────────────────────────────────────
  {
    id: 21,
    question: "Name something a person might talk to when they're alone.",
    answers: [
      { text: "Their pet", points: 38 },
      { text: "Themselves", points: 28 },
      { text: "The TV", points: 16 },
      { text: "Plants", points: 10 },
      { text: "God/Prayer", points: 8 }
    ]
  },
  {
    id: 22,
    question: "Name something people do when no one is watching.",
    answers: [
      { text: "Pick their nose", points: 42 },
      { text: "Dance/Sing", points: 28 },
      { text: "Eat junk food", points: 14 },
      { text: "Talk to themselves", points: 10 },
      { text: "Scratch themselves", points: 6 }
    ]
  },
  {
    id: 23,
    question: "Name a weird thing people name their Wi-Fi.",
    answers: [
      { text: "FBI Surveillance Van", points: 40 },
      { text: "Pretty Fly for a Wi-Fi", points: 28 },
      { text: "Password is Password", points: 16 },
      { text: "Tell My Wi-Fi Love Her", points: 10 },
      { text: "Loading...", points: 6 }
    ]
  },
  {
    id: 24,
    question: "Name something people lie about on a first date.",
    answers: [
      { text: "Their job/income", points: 35 },
      { text: "Their age", points: 28 },
      { text: "Their interests/hobbies", points: 18 },
      { text: "Their relationship history", points: 12 },
      { text: "Their height", points: 7 }
    ]
  },
  {
    id: 25,
    question: "Name something people do in the shower besides wash.",
    answers: [
      { text: "Sing", points: 45 },
      { text: "Think/Daydream", points: 25 },
      { text: "Cry", points: 14 },
      { text: "Rehearse conversations", points: 10 },
      { text: "Dance", points: 6 }
    ]
  },
  {
    id: 26,
    question: "Name a lame excuse people give for not going to the gym.",
    answers: [
      { text: "Too tired", points: 40 },
      { text: "Too busy", points: 28 },
      { text: "It's raining", points: 16 },
      { text: "Forgot gym clothes", points: 10 },
      { text: "Will start Monday", points: 6 }
    ]
  },
  {
    id: 27,
    question: "Name something people pretend to understand but don't.",
    answers: [
      { text: "Taxes", points: 38 },
      { text: "Stock market", points: 26 },
      { text: "Wine tasting", points: 18 },
      { text: "Art", points: 12 },
      { text: "Sports stats", points: 6 }
    ]
  },
  {
    id: 28,
    question: "Name a funny thing someone might say in their sleep.",
    answers: [
      { text: "No! That's mine!", points: 35 },
      { text: "I didn't do it", points: 28 },
      { text: "More pizza please", points: 20 },
      { text: "Stop following me", points: 10 },
      { text: "I love you, sandwich", points: 7 }
    ]
  },
  {
    id: 29,
    question: "Name something people do when they're bored at work.",
    answers: [
      { text: "Scroll social media", points: 42 },
      { text: "Online shopping", points: 25 },
      { text: "Stare into space", points: 16 },
      { text: "Watch YouTube/videos", points: 11 },
      { text: "Doodle", points: 6 }
    ]
  },
  {
    id: 30,
    question: "Name something people Google at 2am.",
    answers: [
      { text: "Weird health symptoms", points: 40 },
      { text: "Ex's social media", points: 24 },
      { text: "Conspiracy theories", points: 16 },
      { text: "Random trivia/facts", points: 12 },
      { text: "How to get rich quick", points: 8 }
    ]
  },
  {
    id: 31,
    question: "Name something that always goes missing in a house.",
    answers: [
      { text: "Socks", points: 42 },
      { text: "TV remote", points: 28 },
      { text: "Keys", points: 16 },
      { text: "Phone charger", points: 8 },
      { text: "Scissors", points: 6 }
    ]
  },
  {
    id: 32,
    question: "Name a bad habit people have at the dinner table.",
    answers: [
      { text: "Being on the phone", points: 45 },
      { text: "Talking with mouth full", points: 26 },
      { text: "Elbows on table", points: 14 },
      { text: "Burping", points: 10 },
      { text: "Eating too fast", points: 5 }
    ]
  },
  {
    id: 33,
    question: "Name something people do to look busy at work.",
    answers: [
      { text: "Type randomly on keyboard", points: 38 },
      { text: "Carry papers around", points: 28 },
      { text: "Stare at screen intensely", points: 18 },
      { text: "Walk fast with purpose", points: 10 },
      { text: "Open spreadsheets", points: 6 }
    ]
  },
  {
    id: 34,
    question: "Name something people say when they get caught eating junk food.",
    answers: [
      { text: "It's just one bite", points: 40 },
      { text: "I was starving", points: 26 },
      { text: "I'll work out later", points: 18 },
      { text: "It's a cheat day", points: 12 },
      { text: "You didn't see anything", points: 4 }
    ]
  },
  {
    id: 35,
    question: "Name something people do when a scary scene comes on a movie.",
    answers: [
      { text: "Cover their eyes", points: 45 },
      { text: "Scream", points: 25 },
      { text: "Hide behind a pillow", points: 16 },
      { text: "Leave the room", points: 8 },
      { text: "Grab someone's arm", points: 6 }
    ]
  },
  // ── Real World Funny ───────────────────────────────────────────────────────
  {
    id: 36,
    question: "Name something people forget to do before leaving the house.",
    answers: [
      { text: "Lock the door", points: 38 },
      { text: "Turn off the stove", points: 26 },
      { text: "Take their phone/charger", points: 18 },
      { text: "Take out the trash", points: 12 },
      { text: "Feed the pet", points: 6 }
    ]
  },
  {
    id: 37,
    question: "Name something people do immediately when they get home from work.",
    answers: [
      { text: "Change out of work clothes", points: 40 },
      { text: "Raid the fridge", points: 26 },
      { text: "Collapse on the couch", points: 18 },
      { text: "Check their phone", points: 10 },
      { text: "Kick off their shoes", points: 6 }
    ]
  },
  {
    id: 38,
    question: "Name something that always happens at the worst possible time.",
    answers: [
      { text: "Phone dies", points: 40 },
      { text: "Car breaks down", points: 25 },
      { text: "Getting sick", points: 18 },
      { text: "Rain with no umbrella", points: 11 },
      { text: "Running out of gas", points: 6 }
    ]
  },
  {
    id: 39,
    question: "Name something people do when stuck in traffic.",
    answers: [
      { text: "Listen to music/podcast", points: 40 },
      { text: "Honk the horn", points: 25 },
      { text: "Eat/Drink", points: 18 },
      { text: "Talk on the phone", points: 12 },
      { text: "Sing out loud", points: 5 }
    ]
  },
  {
    id: 40,
    question: "Name something people say when they don't want to go out.",
    answers: [
      { text: "I'm tired", points: 42 },
      { text: "I have no money", points: 24 },
      { text: "Maybe next time", points: 16 },
      { text: "I'm not feeling well", points: 12 },
      { text: "I have plans already", points: 6 }
    ]
  },
  {
    id: 41,
    question: "Name something people buy but never use.",
    answers: [
      { text: "Gym equipment", points: 38 },
      { text: "Books", points: 26 },
      { text: "Kitchen gadgets", points: 18 },
      { text: "Clothes/shoes", points: 12 },
      { text: "Streaming subscriptions", points: 6 }
    ]
  },
  {
    id: 42,
    question: "Name something that makes a long flight feel longer.",
    answers: [
      { text: "Crying baby", points: 42 },
      { text: "Middle seat", points: 26 },
      { text: "No Wi-Fi", points: 16 },
      { text: "Turbulence", points: 10 },
      { text: "Smelly passenger", points: 6 }
    ]
  },
  {
    id: 43,
    question: "Name something people do when they can't sleep.",
    answers: [
      { text: "Scroll on their phone", points: 44 },
      { text: "Watch TV/Netflix", points: 26 },
      { text: "Count sheep/meditate", points: 14 },
      { text: "Eat a snack", points: 10 },
      { text: "Read a book", points: 6 }
    ]
  },
  {
    id: 44,
    question: "Name a reason someone avoids answering their phone.",
    answers: [
      { text: "It's their boss", points: 36 },
      { text: "It's an unknown number", points: 28 },
      { text: "Don't feel like talking", points: 18 },
      { text: "It's a family member", points: 12 },
      { text: "They're in a meeting", points: 6 }
    ]
  },
  {
    id: 45,
    question: "Name something people do right before a job interview.",
    answers: [
      { text: "Practice answers", points: 36 },
      { text: "Check their appearance", points: 28 },
      { text: "Take deep breaths", points: 18 },
      { text: "Review the company info", points: 12 },
      { text: "Pray/hope for the best", points: 6 }
    ]
  },
  {
    id: 46,
    question: "Name something people always run out of at home.",
    answers: [
      { text: "Toilet paper", points: 44 },
      { text: "Milk", points: 24 },
      { text: "Coffee", points: 16 },
      { text: "Phone charger cable", points: 10 },
      { text: "Dish soap", points: 6 }
    ]
  },
  {
    id: 47,
    question: "Name something that goes wrong at a family gathering.",
    answers: [
      { text: "Family argument", points: 38 },
      { text: "Burnt/bad food", points: 26 },
      { text: "Someone shows up late", points: 18 },
      { text: "Kids misbehave", points: 12 },
      { text: "Not enough food", points: 6 }
    ]
  },
  {
    id: 48,
    question: "Name something people do on their lunch break.",
    answers: [
      { text: "Eat/go out for food", points: 42 },
      { text: "Scroll social media", points: 26 },
      { text: "Take a nap", points: 16 },
      { text: "Run errands", points: 10 },
      { text: "Exercise/walk", points: 6 }
    ]
  },
  {
    id: 49,
    question: "Name something people argue about when choosing a restaurant.",
    answers: [
      { text: "Type of food", points: 40 },
      { text: "Price/budget", points: 26 },
      { text: "Location/distance", points: 18 },
      { text: "Wait time", points: 10 },
      { text: "Parking", points: 6 }
    ]
  },
  {
    id: 50,
    question: "Name something people do at a party when they don't know anyone.",
    answers: [
      { text: "Stick to their phone", points: 44 },
      { text: "Eat the food", points: 26 },
      { text: "Stay near someone they know", points: 16 },
      { text: "Drink more", points: 8 },
      { text: "Leave early", points: 6 }
    ]
  }
];

module.exports = questions;
