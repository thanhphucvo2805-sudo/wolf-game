# 🃏 Ma Sói Online (Werewolf Game Online)

A real-time multiplayer Werewolf/Mafia game built with **Node.js**, **Express**, and **Socket.IO**.

## 🎮 Game Overview

**Ma Sói Online** is an online version of the classic social deduction game where players take on different roles and compete in two teams:
- **Villagers (Dân làng)** - Try to identify and eliminate werewolves during the day
- **Werewolves (Sói)** - Hunt villagers at night while hiding their identity

### Special Roles:
- **Seer (Thầy bói)** - Can check a player's role each night
- **Protector (Người bảo vệ)** - Can shield a player from being killed
- **Hunter (Thợ săn)** - Available in larger games
- **Villager (Dân làng)** - Regular villager with no special powers

## 📋 Features

- ✅ Real-time multiplayer gameplay (6-15 players)
- ✅ Dynamic role distribution based on player count
- ✅ Night phase: Special roles perform actions
- ✅ Day phase: Village votes to eliminate someone
- ✅ Auto-balancing: Game scales roles automatically
- ✅ Live player list with ready status
- ✅ In-game chat
- ✅ System notifications
- ✅ Responsive design (mobile-friendly)

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository:**
```bash
git clone https://github.com/thanhphucvo2805-sudo/wolf-game.git
cd wolf-game
```

2. **Install dependencies:**
```bash
npm install
```

3. **Create `.env` file (optional):**
```bash
cp .env.example .env
```

4. **Start the server:**
```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

5. **Open in browser:**
```
http://localhost:3000
```

## 🎯 How to Play

### Game Flow:
1. **Join Room** - Enter your name and room ID
2. **Ready Up** - Click "Sẵn sàng" when you're ready (minimum 6 players needed)
3. **Receive Role** - Your secret role is assigned
4. **Night Phase** - Special roles perform their actions:
   - Werewolves vote on a target
   - Protector shields someone
   - Seer checks a player's role
5. **Day Phase** - All players vote to eliminate someone
6. **Win Condition**:
   - Villagers win if all werewolves are eliminated
   - Werewolves win if they equal or outnumber villagers

## 📁 Project Structure

```
wolf-game/
├── server.js           # Express + Socket.IO server
├── public/
│   ├── index.html      # Main HTML file
│   ├── style.css       # Styling with glassmorphism
│   └── script.js       # Frontend Socket.IO logic
├── package.json        # Dependencies
├── .env.example        # Environment variables template
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## 🛠 Tech Stack

- **Backend:** Node.js, Express, Socket.IO
- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Real-time Communication:** WebSocket (Socket.IO)
- **Development:** Nodemon

## 📦 Dependencies

```json
{
  "express": "^4.18.2",
  "socket.io": "^4.7.2"
}
```

**Dev Dependencies:**
```json
{
  "nodemon": "^3.0.1"
}
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development
```

## 🚀 Deployment

### Heroku

1. Install Heroku CLI
2. Login to Heroku: `heroku login`
3. Create app: `heroku create your-app-name`
4. Deploy: `git push heroku main`
5. View logs: `heroku logs --tail`

### Other Platforms

For platforms like Replit, Railway, or Render, ensure:
- `PORT` environment variable is set
- Node.js runtime is available
- Install dependencies with `npm install`

## 🐛 Known Issues & TODO

- [ ] Chat messages don't broadcast to all players (local only)
- [ ] Protector role UI not implemented
- [ ] Hunter role actions not implemented
- [ ] Better error handling and validation
- [ ] Player disconnect handling improvements
- [ ] Game statistics/leaderboard
- [ ] Mobile UI optimizations

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the MIT License.

## 🎮 Game References

- Original game: Mafia / Werewolf
- Similar games: Among Us, Town of Salem, One Night Werewolf
- Vietnamese community game: Ma Sói

## 📞 Support

If you encounter any issues:
1. Check existing GitHub Issues
2. Create a new Issue with:
   - Detailed description
   - Steps to reproduce
   - Expected vs actual behavior
   - Browser/OS information

## 👨‍💻 Author

**thanhphucvo2805-sudo** - Original developer

---

**Enjoy the game! 🎉**
