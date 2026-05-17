# 🎯 IPL Akinator - AI Cricket Player Guessing Game

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-14+-black?style=flat-square&logo=next.js)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?style=flat-square&logo=node.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3+-38B2AC?style=flat-square&logo=tailwind-css)
![Google Gemini](https://img.shields.io/badge/Google%20Gemini-API-orange?style=flat-square&logo=google)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

**An intelligent Akinator-style game that guesses IPL cricket players using AI and strategic questioning!**

[Live Demo](#) • [Features](#features) • [Installation](#installation) • [Tech Stack](#tech-stack) • [Contributing](#contributing)

</div>

---

## 🎮 About The Project

IPL Akinator is an interactive web game that challenges you to think of an IPL cricket player while the AI asks strategic questions to narrow down possibilities. Using advanced AI capabilities and a comprehensive database of IPL players from 2008-2025, the game attempts to guess your player with remarkable accuracy.

Perfect for cricket fans who want to test their knowledge and enjoy an engaging interactive experience!

---

## ✨ Features

- 🤖 **AI-Powered Guessing** - Google Gemini API for intelligent questioning
- 🏏 **Comprehensive Player Database** - 2000+ IPL players from 2008-2025
- 🎯 **Smart Question Engine** - Akinator-style yes/no questioning system
- 💾 **Match History** - Browse historical IPL match data with captains
- ⚡ **Fast & Responsive** - Built with Next.js for optimal performance
- 🎨 **Beautiful UI** - Modern, intuitive interface with Tailwind CSS
- 📱 **Mobile Friendly** - Fully responsive design for all devices
- 🔐 **Real-time Predictions** - Instant player guessing with confidence scores

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager
- Google Gemini API key

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/RakeshKumar625/ipl.git
   cd ipl
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 🎮 How to Play

1. **Think of an IPL Player** - Select any player from the IPL (2008-2025)
2. **Answer Questions** - The AI will ask strategic yes/no questions
3. **Guide the AI** - Answer honestly to help narrow down the possibilities
4. **Get the Guess** - After several questions, the AI will attempt to guess your player
5. **Check Results** - See if the AI guessed correctly!

---

## 📁 Project Structure

```
ipl-akinator/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── gemini-predict/    # AI guessing endpoint
│   │   │   └── guess/             # Player confirmation endpoint
│   │   ├── globals.css            # Global styles
│   │   ├── layout.js              # App layout
│   │   └── page.js                # Main game page
│   ├── engine/
│   │   └── akinator.js            # Game logic engine
│   └── data/
│       ├── ipl_player_database.csv # Player dataset
│       └── players.js              # Processed player data
├── public/
│   └── ipl_matches_with_captains_2008_2025.csv
├── tailwind.config.js
├── next.config.mjs
└── package.json
```

---

## 🛠 Tech Stack

| Technology | Purpose |
|-----------|---------|
| [Next.js](https://nextjs.org) | React framework for production |
| [Tailwind CSS](https://tailwindcss.com) | Utility-first CSS framework |
| [Google Gemini API](https://ai.google.dev) | AI-powered questioning & guessing |
| [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) | Core logic & algorithms |
| [Node.js](https://nodejs.org) | Backend runtime environment |

---

## 📦 API Endpoints

### POST `/api/gemini-predict`
Generates the next intelligent question based on game state.

**Request Body:**
```json
{
  "playerList": ["Player1", "Player2", ...],
  "questions": ["Q1", "Q2", ...],
  "answers": [true, false, ...]
}
```

### POST `/api/guess`
Validates player guesses and confirms accuracy.

**Request Body:**
```json
{
  "guessedPlayer": "Player Name",
  "actualPlayer": "Player Name"
}
```

---

## 🎯 Game Statistics

- **Total IPL Players**: 2000+
- **Years Covered**: 2008-2025
- **Teams**: All 10 IPL franchises
- **Average Questions to Guess**: 8-12

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 👨‍💻 Author

**Rakesh Kumar**
- GitHub: [@RakeshKumar625](https://github.com/RakeshKumar625)
- Project: [IPL Akinator](https://github.com/RakeshKumar625/ipl)

---

## 🙏 Acknowledgments

- IPL data sourced from official records (2008-2025)
- AI capabilities powered by Google Gemini
- Built with Next.js and modern web technologies
- Inspired by the classic Akinator game

---

## 📞 Support

If you encounter any issues or have suggestions, please:
- Open an [Issue](https://github.com/RakeshKumar625/ipl/issues)
- Start a [Discussion](https://github.com/RakeshKumar625/ipl/discussions)
- Contact via email

---

<div align="center">

**⭐ If you find this project helpful, please consider giving it a star!**

Made with ❤️ by Rakesh Kumar

</div>
