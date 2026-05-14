const socket = io();

let currentPlayer = null;
let currentRoomId = 'room1';
let myRole = null;

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('playerName').focus();
});

// Join room
function joinRoom() {
    const name = document.getElementById('playerName').value.trim();
    const roomId = document.getElementById('roomId').value.trim() || 'room1';
    
    if (!name) {
        alert('Vui lòng nhập tên!');
        return;
    }
    
    currentRoomId = roomId;
    document.getElementById('currentRoom').textContent = roomId;
    
    socket.emit('joinRoom', { name, roomId });
}

// Toggle ready
function toggleReady() {
    socket.emit('toggleReady', { roomId: currentRoomId });
    updateReadyButtonState();
}

// Start game
function startGame() {
    socket.emit('startGame', { roomId: currentRoomId });
}

// Socket events
socket.on('joinedRoom', (data) => {
    currentPlayer = data.player;
    updatePlayerList(data.players);
    document.getElementById('waitingScreen').classList.remove('active');
    document.getElementById('roomInfo').classList.remove('hidden');
    document.getElementById('readyButton').classList.remove('hidden');
});

socket.on('roomFull', () => {
    alert('Phòng đã đầy! Vui lòng tạo room mới.');
});

socket.on('playerListUpdate', (players) => {
    updatePlayerList(players);
    updateStartButton(players);
});

socket.on('gameStarted', (data) => {
    // Switch to game screen
    document.getElementById('waitingScreen').classList.remove('active');
    document.getElementById('waitingScreen').classList.add('hidden');
    document.getElementById('gameScreen').classList.add('active');
});

socket.on('yourRole', (data) => {
    myRole = data.role;
    const roleDisplay = document.getElementById('yourRole');
    roleDisplay.innerHTML = `<div>🎭 Vai trò của bạn:<br><strong>${getRoleName(data.role)}</strong></div>`;
    roleDisplay.classList.remove('hidden');
});

socket.on('systemMessage', (message) => {
    console.log('System:', message);
});

// Update UI functions
function updatePlayerList(players) {
    const playerList = document.getElementById('playerList');
    playerList.innerHTML = `
        <h3>👥 ${players.length}/15 người chơi</h3>
        ${players.map(p => `
            <div class="player ${p.ready ? 'ready' : ''}">
                <span>👤 ${p.name}</span>
                <span>${p.ready ? '✅ Sẵn sàng' : '⏳ Chờ'}</span>
            </div>
        `).join('')}
    `;
}

function updateStartButton(players) {
    const startBtn = document.getElementById('startBtn');
    // Show start button if user is first player and enough players
    if (players.length >= 6 && players[0]?.id === currentPlayer.id) {
        startBtn.classList.remove('hidden');
    } else {
        startBtn.classList.add('hidden');
    }
}

function updateReadyButtonState() {
    const readyBtn = document.getElementById('readyBtn');
    if (currentPlayer.ready) {
        readyBtn.textContent = 'Hủy sẵn sàng';
        readyBtn.style.background = 'linear-gradient(135deg, #ff9800 0%, #fb8c00 100%)';
    } else {
        readyBtn.textContent = 'Sẵn sàng';
        readyBtn.style.background = 'linear-gradient(135deg, #4caf50 0%, #45a049 100%)';
    }
}

function getRoleName(role) {
    const names = {
        villager: '👨 Dân làng',
        werewolf: '🐺 Sói',
        seer: '🔮 Thầy bói',
        protector: '🛡️ Người bảo vệ',
        hunter: '🏹 Thợ săn'
    };
    return names[role] || role;
}
