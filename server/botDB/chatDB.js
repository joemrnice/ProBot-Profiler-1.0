// ChatDB JSON response engine
const chatDB = {
  "hello": [
    "Hello there!👋",
    "How can I assist you today? ",
    "I'm your friendly chatbot.",
    "Feel free to ask me anything."
  ],
  "help": [
    "Welcome to the GitHub Users Resource Engine!\n",
    "Available categories:\n",
    "trending_developers - Developers currently trending on GitHub",
    "most_active_contributors - Users with the highest number of contributions",
    "influential_developers - Developers who have made significant impacts in their fields",
    "notable_profiles - Profiles of developers with unique or standout contributions",
    "Use these categories to explore famous GitHub users and their work.",
    "hello - Greet the bot",
    "help - Show help information",
    "time - Current server time",
    "code - Get coding assistance",
    "bye - End conversation"
  ],
  "time": [
    `Current server time is: ${new Date().toLocaleTimeString()}`,
    "Timezone: UTC",
    "Date: " + new Date().toLocaleDateString()
  ],
  "code": [
    "I can help with:",
    "JavaScript, Python, C++",
    "Web development: React, Node.js",
    "APIs, databases, algorithms",
    "Try asking specific coding questions"
  ],
  "bye": [
    "Goodbye! 👋",
    "Thanks for chatting with me!",
    "Come back anytime you need help.",
    "Have a great day! 😊"
  ],
  "default": [
    "I'm not sure I understand...",
    "Try asking something else?",
    "You can type 'help' for assistance.",
    "I'm still learning! 😅"
  ],
  "error": [
    "Oops! Something went wrong.",
    "Please try again later.",
    "If the problem persists, contact support."
  ],
  "greet": [
    "Hi there! How can I help you today?",
    "Welcome! I'm here to assist you.",
    "Hello! What would you like to know?",
    "Greetings! Feel free to ask me anything."
  ],
  "joke": [
    "Why did the programmer quit his job?",
    "Because he didn't get arrays! 😂",
    "Want to hear another joke?",
    "Just type 'joke' for more laughs!",
    "Remember, coding is fun!"
  ],
  "motivation": [
    "Keep pushing forward! 💪",
    "Every line of code is a step closer to success.",
    "Believe in yourself and your coding skills.",
    "You can achieve anything with persistence!",
    "Remember, every expert was once a beginner."
  ],
  "weather": [
    "The weather today is sunny with a chance of code.",
    "Perfect day for coding outside! ☀️",
    "Remember to take breaks and enjoy the sunshine!",
    "Stay hydrated while you code! 💧"
  ],
  "quote": [
    "Code is like humor. When you have to explain it, it’s bad.",
    "Keep calm and code on!",
    "Every programmer was once a beginner.",
    "Debugging is like being the detective in a crime movie where you are also finding the clues.",
    "The best way to predict the future is to invent it."
  ]
};

export default chatDB;