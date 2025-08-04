# ProBot Profiler 1.0

 ![ProBot Profiler Screenshot](./images/probot.png)

---

A sleek and modern chatbot application built with Node.js, Express, React/Vite, Tailwind CSS, and Axios, providing information on GitHub users, famous scientists, and more through a conversational interface. The chatbot features a light theme, responsive design with an integrated code editor for a seamless user experience.

## 🚀 Table of Contents

- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Usage](#usage)
- [Features](#features)
- [Screenshots](#screenshots)
- [Tech Stack](#tech-stack)
- [Contributing](#contributing)
- [License](#license)
- [Contact](#contact)

---

## 📁 Project-Structure

```
ProBot-Profiler-1.0/
├── server/         # Express backend 
│   ├── app.js
│   ├── routes/
│   |── utils/
|   |-- bot/
|   |-- botDB/
└── web-client/     # React frontend
    ├── src/
    └── public/
```

## 🚀 Prerequisites
Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/)
- A code editor like [VSCode](https://code.visualstudio.com/)
- Basic knowledge of React and JavaScript

---
### 🔽 Installation

```bash
# Clone the repository
$ git clone https://github.com/joemrnice/ProBot-Profiler-1.0.git
$ cd ProBot-Profiler-1.0

# Install server dependencies
$ cd server && npm install

# Install client dependencies
$ cd ../web-client && npm install
```

### ▶▶ Running the Application

```bash
# Start the backend server
$ cd server && npm run dev

# In a new terminal, start the frontend
$ cd ../web-client && npm run dev
```

Visit [http://localhost:5173](http://localhost:5173) to use the chatbot.


---
## ✅ Usage
Once the application is running, interact with the chatbot by typing queries into the input field. Here are some examples:

- Type `"Newton"` to get information about Isaac Newton.
- Type `"Physics"` to see a list of scientists in that field.
- Type `"help"` to view available commands.

The chatbot will respond with relevant information or guide you on how to use it.
---
## 💖 Features
- **Real-time Conversation**: Engage in dynamic, real-time chats with the bot.
- **Information Retrieval**: Access details on famous GitHub users, scientists, and more.
- **Modern UI**: Enjoy a light-themed, responsive interface with smooth animations and glassmorphism effects.
- **Integrated Editor**: Use the built-in code editor for input, with a merged send button for a seamless experience.
---
## Screenshots
- ![Chat Interface](./images/probotprofilershot.png)
---
## 👩‍💻 Tech Stack
- **Frontend**: React, Tailwind CSS, Monaco Editor
- **Backend**: Node.js, Express
- **Data**: JSON files (`chatDB`, `githubUsersDB`, `famousScientists`)
---

## 🤝 Contributing

Contributions are welcome! Please feel free to open an issue or submit a pull request. For major changes, kindly open an issue first to discuss your ideas.

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).

---
## 📧 Contact
For any inquiries, please contact [josephlahaikanumrnice@gmail.com](mailto://josephlahaikanumrnice@gmail.com) or visit [joemrnice](https://github.com/joemrnice).
