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
  }
];

module.exports = questions;
