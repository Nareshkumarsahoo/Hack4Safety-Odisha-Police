const socket = io();
let currentSession = {};

document.addEventListener('DOMContentLoaded', function() {
    // Get session data from localStorage
    const sessionId = localStorage.getItem('sessionId');
    const roomId = localStorage.getItem('roomId');
    const userName = localStorage.getItem('userName');

    console.log('Chat page loaded with session:', { sessionId, roomId, userName });

    if (!sessionId || !roomId || !userName) {
        alert('Invalid session. Returning to login.');
        window.location.href = '/';
        return;
    }

    currentSession = { sessionId, roomId, userName };

    // First validate the session with the server
    validateSession()
        .then(isValid => {
            if (isValid) {
                initializeChat();
            } else {
                alert('Session expired or invalid. Returning to login.');
                clearStorageAndRedirect();
            }
        })
        .catch(error => {
            console.error('Session validation error:', error);
            alert('Error validating session. Returning to login.');
            clearStorageAndRedirect();
        });
});

async function validateSession() {
    try {
        const sessionId = localStorage.getItem('sessionId');
        const roomId = localStorage.getItem('roomId');
        
        const response = await fetch('/api/validate-session', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ sessionId, roomId })
        });

        const data = await response.json();
        console.log('Session validation response:', data);
        return data.success;
    } catch (error) {
        console.error('Error validating session:', error);
        return false;
    }
}

function initializeChat() {
    // Update UI
    document.getElementById('currentRoom').textContent = `Room: ${currentSession.roomId}`;
    
    // Join the room via socket
    socket.emit('join-room', {
        sessionId: currentSession.sessionId,
        roomId: currentSession.roomId
    });

    // Setup event listeners
    setupEventListeners();
}

function setupEventListeners() {
    const messageInput = document.getElementById('messageInput');
    
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMessage();
        }
    });

    messageInput.addEventListener('input', function() {
        socket.emit('typing', this.value.length > 0);
    });

    // Socket event listeners
    socket.on('join-success', handleJoinSuccess);
    socket.on('join-error', handleJoinError);
    socket.on('new-message', handleNewMessage);
    socket.on('user-joined', handleUserJoined);
    socket.on('user-left', handleUserLeft);
    socket.on('user-typing', handleUserTyping);
    socket.on('room-history', handleRoomHistory);
    socket.on('user-list-update', handleUserListUpdate);
    socket.on('error', handleError);
}

function handleJoinSuccess(data) {
    console.log('Successfully joined room:', data);
    document.getElementById('currentRoom').textContent = `Room: ${data.roomId} - ${data.userName}`;
    addSystemMessage(`You joined the room successfully`);
}

function handleJoinError(error) {
    console.error('Join error:', error);
    alert('Failed to join room: ' + error);
    clearStorageAndRedirect();
}

function handleNewMessage(data) {
    const messagesContainer = document.getElementById('messagesContainer');
    const messageElement = createMessageElement(data, false);
    messagesContainer.appendChild(messageElement);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function handleUserJoined(data) {
    addSystemMessage(`${data.userName} joined the room`);
    updateUserCount(data.userCount);
}

function handleUserLeft(data) {
    addSystemMessage(`${data.userName} left the room`);
    updateUserCount(data.userCount);
}

function handleUserTyping(data) {
    const indicator = document.getElementById('typingIndicator');
    indicator.textContent = data.isTyping ? `${data.userName} is typing...` : '';
}

function handleRoomHistory(messages) {
    const messagesContainer = document.getElementById('messagesContainer');
    // Clear existing messages except system message
    messagesContainer.innerHTML = '<div class="system-message"><p>Secure connection established. All communications are encrypted and logged.</p></div>';
    
    messages.forEach(message => {
        const messageElement = createMessageElement(message, true);
        messagesContainer.appendChild(messageElement);
    });
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function handleUserListUpdate(users) {
    const usersList = document.getElementById('usersList');
    usersList.innerHTML = '';
    
    users.forEach(user => {
        const userElement = document.createElement('div');
        userElement.className = 'user-item';
        userElement.textContent = user;
        usersList.appendChild(userElement);
    });
    
    document.getElementById('userCount').textContent = `${users.length} users`;
}

function handleError(error) {
    console.error('Socket error:', error);
    if (error.includes('expired') || error.includes('invalid')) {
        alert('Session error: ' + error);
        clearStorageAndRedirect();
    }
}

function createMessageElement(data, isHistorical) {
    const messageDiv = document.createElement('div');
    const isOwnMessage = data.socketId === socket.id;
    
    messageDiv.className = `message ${isOwnMessage ? 'own' : 'other'}`;
    
    const header = document.createElement('div');
    header.className = 'message-header';
    header.textContent = `${data.userName} • ${formatTime(data.timestamp)}`;
    
    const content = document.createElement('div');
    content.textContent = data.message;
    
    messageDiv.appendChild(header);
    messageDiv.appendChild(content);
    
    if (!isHistorical) {
        messageDiv.style.animation = 'fadeIn 0.3s ease-in';
    }
    
    return messageDiv;
}

function addSystemMessage(message) {
    const messagesContainer = document.getElementById('messagesContainer');
    const systemMessage = document.createElement('div');
    systemMessage.className = 'message system';
    systemMessage.textContent = message;
    messagesContainer.appendChild(systemMessage);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function updateUserCount(count) {
    document.getElementById('userCount').textContent = `${count} users`;
}

// Make functions globally accessible
window.sendMessage = function() {
    const messageInput = document.getElementById('messageInput');
    const message = messageInput.value.trim();
    
    if (message) {
        socket.emit('send-message', {
            message: message,
            type: 'text'
        });
        messageInput.value = '';
        socket.emit('typing', false);
    }
}

window.leaveRoom = function() {
    if (confirm('Are you sure you want to leave the room?')) {
        clearStorageAndRedirect();
    }
}

window.clearChat = function() {
    if (confirm('Clear all messages in this chat?')) {
        const messagesContainer = document.getElementById('messagesContainer');
        messagesContainer.innerHTML = '<div class="system-message"><p>Chat cleared</p></div>';
    }
}

window.exportChat = function() {
    const messages = document.querySelectorAll('.message');
    let log = `Police Department Chat Log - Room: ${currentSession.roomId}\n`;
    log += `Export Date: ${new Date().toLocaleString()}\n\n`;
    
    messages.forEach(message => {
        const header = message.querySelector('.message-header');
        const content = message.querySelector('div:last-child');
        if (header && content) {
            log += `${header.textContent}: ${content.textContent}\n`;
        }
    });
    
    const blob = new Blob([log], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `police-chat-${currentSession.roomId}-${Date.now()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
}

function clearStorageAndRedirect() {
    localStorage.removeItem('sessionId');
    localStorage.removeItem('roomId');
    localStorage.removeItem('userName');
    window.location.href = '/';
}

function formatTime(timestamp) {
    return new Date(timestamp).toLocaleTimeString();
}

// Add some basic styles for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);