const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

app.use(express.static('public'));

// Store game state for each room
const rooms = new Map();

function createGameState(roomId) {
  return {
    roomId,
    players: [],
    maxPlayers: 15,
    phase: 'waiting', // waiting, started
    roles: []
  };
}

function getGameState(roomId) {
  if (!rooms.has(roomId)) {
    rooms.set(roomId, createGameState(roomId));
  }
  return rooms.get(roomId);
}

// Role distribution by player count
const ROLES_DISTRIBUTION = {
  6: { villager: 3, werewolf: 2, seer: 1 },
  7: { villager: 3, werewolf: 2, seer: 1, protector: 1 },
  8: { villager: 4, werewolf: 2, seer: 1, protector: 1 },
  9: { villager: 4, werewolf: 3, seer: 1, protector: 1 },
  10: { villager: 5, werewolf: 3, seer: 1, protector: 1 },
  11: { villager: 5, werewolf: 3, seer: 1, protector: 1, hunter: 1 },
  12: { villager: 6, werewolf: 4, seer: 1, protector: 1 },
  13: { villager: 6, werewolf: 4, seer: 1, protector: 1, hunter: 1 },
  14: { villager: 7, werewolf: 4, seer: 1, protector: 1, hunter: 1 },
  15: { villager: 7, werewolf: 5, seer: 1, protector: 1, hunter: 1 }
};

// Socket connections
io.on('connection', (socket) => {
  console.log('Người chơi mới kết nối:', socket.id);

  socket.on('joinRoom', (data) => {
    const roomId = data.roomId || 'room1';
    const gameState = getGameState(roomId);

    if (gameState.players.length < gameState.maxPlayers && gameState.phase === 'waiting') {
      const player = {
        id: socket.id,
        name: data.name || `Người chơi ${gameState.players.length + 1}`,
        role: null,
        ready: false
      };
      
      gameState.players.push(player);
      socket.join(roomId);
      socket.emit('joinedRoom', { player, players: gameState.players });
      io.to(roomId).emit('playerListUpdate', gameState.players);
      
      console.log(`${player.name} đã tham gia phòng ${roomId}. Tổng: ${gameState.players.length}`);
    } else {
      socket.emit('roomFull');
    }
  });

  socket.on('toggleReady', (data) => {
    const roomId = data.roomId || 'room1';
    const gameState = getGameState(roomId);
    const player = gameState.players.find(p => p.id === socket.id);
    
    if (player) {
      player.ready = !player.ready;
      io.to(roomId).emit('playerListUpdate', gameState.players);
      
      // Auto-start if 6+ players and all ready
      if (gameState.players.length >= 6 && gameState.players.every(p => p.ready)) {
        startGame(roomId);
      }
    }
  });

  socket.on('startGame', (data) => {
    const roomId = data.roomId || 'room1';
    const gameState = getGameState(roomId);
    
    if (gameState.players.length >= 6 && gameState.phase === 'waiting') {
      startGame(roomId);
    }
  });

  socket.on('disconnect', () => {
    // Find which room this player was in
    for (let [roomId, gameState] of rooms.entries()) {
      const playerIndex = gameState.players.findIndex(p => p.id === socket.id);
      if (playerIndex !== -1) {
        gameState.players.splice(playerIndex, 1);
        console.log(`Người chơi đã ngắt kết nối khỏi ${roomId}`);
        
        // Reset game if not enough players
        if (gameState.players.length < 6 && gameState.phase !== 'waiting') {
          resetGame(roomId);
          io.to(roomId).emit('systemMessage', 'Không đủ người chơi. Game đã reset.');
        }
        
        io.to(roomId).emit('playerListUpdate', gameState.players);
        
        // Delete empty room
        if (gameState.players.length === 0) {
          rooms.delete(roomId);
          console.log(`Phòng ${roomId} đã bị xóa (không có người chơi)`);
        }
        break;
      }
    }
  });
});

function startGame(roomId) {
  const gameState = getGameState(roomId);
  gameState.phase = 'started';
  
  // Assign roles
  assignRoles(gameState);
  
  console.log(`Game bắt đầu ở phòng ${roomId}`);
  io.to(roomId).emit('gameStarted', { players: gameState.players });
  
  // Send role privately to each player
  gameState.players.forEach(player => {
    io.to(player.id).emit('yourRole', { role: player.role });
  });
}

function assignRoles(gameState) {
  const playerCount = gameState.players.length;
  const rolesConfig = ROLES_DISTRIBUTION[playerCount] || ROLES_DISTRIBUTION[15];
  
  let roles = [];
  Object.entries(rolesConfig).forEach(([role, count]) => {
    for (let i = 0; i < count; i++) {
      roles.push(role);
    }
  });
  
  // Shuffle roles
  roles = roles.sort(() => Math.random() - 0.5);
  
  gameState.players.forEach((player, index) => {
    player.role = roles[index];
  });
  
  gameState.roles = roles;
}

function resetGame(roomId) {
  const gameState = getGameState(roomId);
  gameState.phase = 'waiting';
  gameState.players.forEach(p => {
    p.role = null;
    p.ready = false;
  });
  gameState.roles = [];
}

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});
