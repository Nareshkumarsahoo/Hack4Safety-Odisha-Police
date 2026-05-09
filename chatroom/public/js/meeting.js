const socket = io();
let currentSession = {};
let localStream = null;
let peers = {};
let isVideoEnabled = true;
let isAudioEnabled = true;

// WebRTC configuration
const configuration = {
    iceServers: [
        { urls: 'stun:stun.l.google.com:19302' },
        { urls: 'stun:stun1.l.google.com:19302' }
    ]
};

// Initialize session storage for video frames
function initializeVideoSession() {
    if (!sessionStorage.getItem('videoFrames')) {
        sessionStorage.setItem('videoFrames', JSON.stringify({}));
    }
    if (!sessionStorage.getItem('peerConnections')) {
        sessionStorage.setItem('peerConnections', JSON.stringify({}));
    }
}

document.addEventListener('DOMContentLoaded', function() {
    // Initialize session storage
    initializeVideoSession();
    
    // Get session data from localStorage
    const sessionId = localStorage.getItem('sessionId');
    const roomId = localStorage.getItem('roomId');
    const userName = localStorage.getItem('userName');

    console.log('Meeting page loaded with session:', { sessionId, roomId, userName });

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
                initializeMeeting();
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
        console.log('Meeting session validation response:', data);
        return data.success;
    } catch (error) {
        console.error('Error validating session:', error);
        return false;
    }
}

function initializeMeeting() {
    // Update UI
    document.getElementById('meetingRoom').textContent = `Room: ${currentSession.roomId}`;
    
    // Join the room via socket with proper session data
    socket.emit('join-room', {
        sessionId: currentSession.sessionId,
        roomId: currentSession.roomId,
        userName: currentSession.userName
    });

    // Initialize video/audio
    initializeMedia();

    // Setup event listeners
    setupEventListeners();
    
    // Restore any existing video frames from session storage
    restoreVideoFrames();
}

async function initializeMedia() {
    try {
        localStream = await navigator.mediaDevices.getUserMedia({
            video: {
                width: { ideal: 640 },
                height: { ideal: 480 },
                frameRate: { ideal: 24 }
            },
            audio: {
                echoCancellation: true,
                noiseSuppression: true,
                autoGainControl: true
            }
        });
        
        const localVideo = document.getElementById('localVideo');
        localVideo.srcObject = localStream;
        
        // Store local video state in session storage
        updateVideoFrameInSession(socket.id, {
            userName: currentSession.userName,
            streamActive: true,
            videoEnabled: true,
            audioEnabled: true,
            isLocal: true
        });
        
        console.log('Media devices initialized successfully');
        
    } catch (error) {
        console.error('Error accessing media devices:', error);
        alert('Unable to access camera/microphone. Please check permissions. You can still use the chat feature.');
        // Create a dummy stream for audio-only users
        try {
            localStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        } catch (audioError) {
            console.log('Audio also not available, proceeding without media');
        }
    }
}

function setupEventListeners() {
    const messageInput = document.getElementById('meetingMessageInput');
    
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendMeetingMessage();
        }
    });

    // Socket event listeners for WebRTC
    socket.on('user-joined', handleUserJoined);
    socket.on('user-left', handleUserLeft);
    socket.on('user-ready', handleUserReady);
    socket.on('offer', handleOffer);
    socket.on('answer', handleAnswer);
    socket.on('ice-candidate', handleIceCandidate);
    
    // Chat event listeners
    socket.on('join-success', handleJoinSuccess);
    socket.on('join-error', handleJoinError);
    socket.on('new-message', handleNewMeetingMessage);
    socket.on('room-history', handleMeetingHistory);
    socket.on('user-list-update', handleUserListUpdate);
    socket.on('error', handleError);
    
    // Handle page refresh/close
    window.addEventListener('beforeunload', handlePageUnload);
}

// Session Storage Management
function updateVideoFrameInSession(socketId, videoData) {
    const videoFrames = JSON.parse(sessionStorage.getItem('videoFrames') || '{}');
    videoFrames[socketId] = {
        ...videoData,
        lastUpdated: Date.now()
    };
    sessionStorage.setItem('videoFrames', JSON.stringify(videoFrames));
}

function removeVideoFrameFromSession(socketId) {
    const videoFrames = JSON.parse(sessionStorage.getItem('videoFrames') || '{}');
    delete videoFrames[socketId];
    sessionStorage.setItem('videoFrames', JSON.stringify(videoFrames));
}

function getVideoFrameFromSession(socketId) {
    const videoFrames = JSON.parse(sessionStorage.getItem('videoFrames') || '{}');
    return videoFrames[socketId];
}

function getAllVideoFrames() {
    return JSON.parse(sessionStorage.getItem('videoFrames') || '{}');
}

function restoreVideoFrames() {
    const videoFrames = getAllVideoFrames();
    console.log('Restoring video frames:', videoFrames);
    
    // Remove any stale frames (older than 5 minutes)
    const now = Date.now();
    Object.keys(videoFrames).forEach(socketId => {
        if (now - videoFrames[socketId].lastUpdated > 5 * 60 * 1000) {
            removeVideoFrameFromSession(socketId);
        }
    });
}

// WebRTC Functions
function handleUserJoined(data) {
    console.log('User joined:', data.userName, data.socketId);
    addMeetingSystemMessage(`${data.userName} joined the meeting`);
    
    // Store user info in session storage
    updateVideoFrameInSession(data.socketId, {
        userName: data.userName,
        streamActive: false,
        videoEnabled: true,
        audioEnabled: true,
        isLocal: false,
        lastUpdated: Date.now()
    });
    
    // If we have local stream and this is not ourselves, create an offer
    if (localStream && data.socketId !== socket.id) {
        setTimeout(() => {
            createOffer(data.socketId);
        }, 1000);
    }
    
    updateParticipantsList();
}

function handleUserReady(data) {
    console.log('User ready for connection:', data.socketId);
    if (localStream && data.socketId !== socket.id) {
        createOffer(data.socketId);
    }
}

function handleUserLeft(data) {
    console.log('User left:', data.userName, data.socketId);
    addMeetingSystemMessage(`${data.userName} left the meeting`);
    
    // Remove from session storage
    removeVideoFrameFromSession(data.socketId);
    
    // Remove the user's video element
    removeVideoElement(data.socketId);
    
    // Clean up peer connection
    if (peers[data.socketId]) {
        peers[data.socketId].close();
        delete peers[data.socketId];
    }
    
    updateParticipantsList();
}

async function createOffer(targetSocketId) {
    try {
        if (peers[targetSocketId]) {
            console.log('Peer connection already exists for:', targetSocketId);
            return;
        }

        const peerConnection = new RTCPeerConnection(configuration);
        peers[targetSocketId] = peerConnection;

        // Add local stream to connection
        if (localStream) {
            localStream.getTracks().forEach(track => {
                peerConnection.addTrack(track, localStream);
            });
        }

        // Handle incoming stream from remote peer
        peerConnection.ontrack = (event) => {
            console.log('Received remote stream from:', targetSocketId);
            const remoteStream = event.streams[0];
            
            // Update session storage
            updateVideoFrameInSession(targetSocketId, {
                ...getVideoFrameFromSession(targetSocketId),
                streamActive: true,
                hasVideo: remoteStream.getVideoTracks().length > 0,
                hasAudio: remoteStream.getAudioTracks().length > 0
            });
            
            createVideoElement(targetSocketId, remoteStream);
        };

        // Handle ICE candidates
        peerConnection.onicecandidate = (event) => {
            if (event.candidate) {
                socket.emit('ice-candidate', {
                    to: targetSocketId,
                    candidate: event.candidate
                });
            }
        };

        // Handle connection state changes
        peerConnection.onconnectionstatechange = () => {
            console.log(`Connection state with ${targetSocketId}:`, peerConnection.connectionState);
            
            if (peerConnection.connectionState === 'connected') {
                updateVideoFrameInSession(targetSocketId, {
                    ...getVideoFrameFromSession(targetSocketId),
                    connected: true
                });
            }
        };

        // Create and send offer
        const offer = await peerConnection.createOffer();
        await peerConnection.setLocalDescription(offer);
        
        socket.emit('offer', {
            to: targetSocketId,
            offer: offer
        });

        console.log('Offer created and sent to:', targetSocketId);

    } catch (error) {
        console.error('Error creating offer:', error);
    }
}

async function handleOffer(data) {
    try {
        if (peers[data.from]) {
            console.log('Peer connection already exists for offer from:', data.from);
            return;
        }

        const peerConnection = new RTCPeerConnection(configuration);
        peers[data.from] = peerConnection;

        // Add local stream to connection
        if (localStream) {
            localStream.getTracks().forEach(track => {
                peerConnection.addTrack(track, localStream);
            });
        }

        // Handle incoming stream from remote peer
        peerConnection.ontrack = (event) => {
            console.log('Received remote stream from offer:', data.from);
            const remoteStream = event.streams[0];
            
            // Update session storage
            updateVideoFrameInSession(data.from, {
                ...getVideoFrameFromSession(data.from),
                streamActive: true,
                hasVideo: remoteStream.getVideoTracks().length > 0,
                hasAudio: remoteStream.getAudioTracks().length > 0
            });
            
            createVideoElement(data.from, remoteStream);
        };

        // Handle ICE candidates
        peerConnection.onicecandidate = (event) => {
            if (event.candidate) {
                socket.emit('ice-candidate', {
                    to: data.from,
                    candidate: event.candidate
                });
            }
        };

        // Set remote description and create answer
        await peerConnection.setRemoteDescription(data.offer);
        const answer = await peerConnection.createAnswer();
        await peerConnection.setLocalDescription(answer);
        
        socket.emit('answer', {
            to: data.from,
            answer: answer
        });

        console.log('Answer created and sent to:', data.from);

    } catch (error) {
        console.error('Error handling offer:', error);
    }
}

async function handleAnswer(data) {
    try {
        const peerConnection = peers[data.from];
        if (peerConnection) {
            await peerConnection.setRemoteDescription(data.answer);
            console.log('Answer processed for:', data.from);
        }
    } catch (error) {
        console.error('Error handling answer:', error);
    }
}

async function handleIceCandidate(data) {
    try {
        const peerConnection = peers[data.from];
        if (peerConnection) {
            await peerConnection.addIceCandidate(data.candidate);
        }
    } catch (error) {
        console.error('Error handling ICE candidate:', error);
    }
}

function createVideoElement(socketId, stream) {
    // Remove existing video element if it exists
    removeVideoElement(socketId);

    const remoteVideosContainer = document.getElementById('remoteVideos');
    
    const videoContainer = document.createElement('div');
    videoContainer.className = 'remote-video';
    videoContainer.id = `video-${socketId}`;
    
    const video = document.createElement('video');
    video.autoplay = true;
    video.playsInline = true;
    video.muted = false; // Allow audio from remote users
    video.srcObject = stream;
    
    const videoLabel = document.createElement('div');
    videoLabel.className = 'video-label';
    
    const userInfo = getVideoFrameFromSession(socketId);
    videoLabel.textContent = userInfo ? userInfo.userName : `User ${socketId.substring(0, 8)}`;
    
    // Add video status indicators
    const statusIndicator = document.createElement('div');
    statusIndicator.className = 'video-status';
    statusIndicator.innerHTML = `
        <span class="video-indicator">📹</span>
        <span class="audio-indicator">🎤</span>
    `;
    
    videoContainer.appendChild(video);
    videoContainer.appendChild(videoLabel);
    videoContainer.appendChild(statusIndicator);
    remoteVideosContainer.appendChild(videoContainer);
    
    console.log('Created video element for:', socketId);
    
    // Update video grid layout
    updateVideoGrid();
}

function removeVideoElement(socketId) {
    const existingVideo = document.getElementById(`video-${socketId}`);
    if (existingVideo) {
        existingVideo.remove();
        console.log('Removed video element for:', socketId);
        updateVideoGrid();
    }
}

function updateVideoGrid() {
    const videoContainer = document.getElementById('videoContainer');
    const remoteVideos = document.querySelectorAll('.remote-video');
    const totalVideos = 1 + remoteVideos.length; // local + remote
    
    // Adjust grid layout based on number of videos
    if (totalVideos <= 2) {
        videoContainer.style.gridTemplateColumns = '1fr 1fr';
    } else if (totalVideos <= 4) {
        videoContainer.style.gridTemplateColumns = 'repeat(2, 1fr)';
    } else {
        videoContainer.style.gridTemplateColumns = 'repeat(auto-fit, minmax(300px, 1fr))';
    }
}

// [Rest of the functions remain the same as previous version - handleJoinSuccess, handleNewMeetingMessage, etc.]
// ... (Include all the chat functions from previous version)

function handleJoinSuccess(data) {
    console.log('Successfully joined meeting room:', data);
    document.getElementById('meetingRoom').textContent = `Room: ${data.roomId} - ${data.userName}`;
    addMeetingSystemMessage(`You joined the meeting successfully`);
    
    // Notify others that we're ready for connections
    socket.emit('user-ready', { socketId: socket.id });
    
    updateParticipantsList();
}

function handleJoinError(error) {
    console.error('Join error:', error);
    alert('Failed to join meeting room: ' + error);
    clearStorageAndRedirect();
}

function handleNewMeetingMessage(data) {
    const messagesContainer = document.getElementById('meetingMessages');
    const messageElement = createMeetingMessageElement(data, false);
    messagesContainer.appendChild(messageElement);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function handleMeetingHistory(messages) {
    const messagesContainer = document.getElementById('meetingMessages');
    messagesContainer.innerHTML = '<div class="system-message"><p>Meeting chat started. All messages are secure.</p></div>';
    
    messages.forEach(message => {
        const messageElement = createMeetingMessageElement(message, true);
        messagesContainer.appendChild(messageElement);
    });
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function handleUserListUpdate(users) {
    updateParticipantsList(users);
}

function handleError(error) {
    console.error('Socket error:', error);
    if (error.includes('expired') || error.includes('invalid')) {
        alert('Session error: ' + error);
        clearStorageAndRedirect();
    }
}

function createMeetingMessageElement(data, isHistorical) {
    const messageDiv = document.createElement('div');
    const isOwnMessage = data.socketId === socket.id;
    
    messageDiv.className = `message ${isOwnMessage ? 'own' : 'other'}`;
    messageDiv.style.marginBottom = '10px';
    messageDiv.style.padding = '8px 12px';
    messageDiv.style.borderRadius = '8px';
    messageDiv.style.maxWidth = '100%';
    messageDiv.style.background = isOwnMessage ? '#0066ff' : '#e9ecef';
    messageDiv.style.color = isOwnMessage ? 'white' : '#333';
    
    const header = document.createElement('div');
    header.style.fontSize = '0.8em';
    header.style.opacity = '0.8';
    header.style.marginBottom = '4px';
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

function addMeetingSystemMessage(message) {
    const messagesContainer = document.getElementById('meetingMessages');
    const systemMessage = document.createElement('div');
    systemMessage.className = 'message system';
    systemMessage.style.background = '#fff3cd';
    systemMessage.style.color = '#856404';
    systemMessage.style.textAlign = 'center';
    systemMessage.style.fontStyle = 'italic';
    systemMessage.style.padding = '8px 12px';
    systemMessage.style.borderRadius = '8px';
    systemMessage.style.marginBottom = '10px';
    systemMessage.textContent = message;
    messagesContainer.appendChild(systemMessage);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function updateParticipantsList(users = null) {
    const participantsList = document.getElementById('participantsList');
    
    if (users && Array.isArray(users)) {
        participantsList.innerHTML = '';
        users.forEach(user => {
            const isCurrentUser = user === currentSession.userName;
            const participantElement = document.createElement('div');
            participantElement.className = 'participant-item';
            participantElement.textContent = isCurrentUser ? `${user} (You)` : user;
            participantsList.appendChild(participantElement);
        });
    }
}

// Control Functions
window.toggleVideo = function() {
    if (localStream) {
        const videoTrack = localStream.getVideoTracks()[0];
        if (videoTrack) {
            videoTrack.enabled = !videoTrack.enabled;
            isVideoEnabled = videoTrack.enabled;
            const videoButton = document.getElementById('toggleVideo');
            videoButton.textContent = isVideoEnabled ? '📹 Video' : '❌ Video Off';
            videoButton.style.background = isVideoEnabled ? '#17a2b8' : '#6c757d';
            
            // Update session storage
            updateVideoFrameInSession(socket.id, {
                ...getVideoFrameFromSession(socket.id),
                videoEnabled: isVideoEnabled
            });
        }
    }
}

window.toggleAudio = function() {
    if (localStream) {
        const audioTrack = localStream.getAudioTracks()[0];
        if (audioTrack) {
            audioTrack.enabled = !audioTrack.enabled;
            isAudioEnabled = audioTrack.enabled;
            const audioButton = document.getElementById('toggleAudio');
            audioButton.textContent = isAudioEnabled ? '🎤 Audio' : '🔇 Audio Off';
            audioButton.style.background = isAudioEnabled ? '#17a2b8' : '#6c757d';
            
            // Update session storage
            updateVideoFrameInSession(socket.id, {
                ...getVideoFrameFromSession(socket.id),
                audioEnabled: isAudioEnabled
            });
        }
    }
}

window.leaveMeeting = function() {
    if (confirm('Are you sure you want to leave the meeting?')) {
        handlePageUnload();
        clearStorageAndRedirect();
    }
}

function handlePageUnload() {
    // Stop all media tracks
    if (localStream) {
        localStream.getTracks().forEach(track => track.stop());
    }
    
    // Close all peer connections
    Object.values(peers).forEach(peer => {
        peer.close();
    });
    peers = {};
    
    // Clear session storage for this meeting
    sessionStorage.removeItem('videoFrames');
    sessionStorage.removeItem('peerConnections');
}

window.sendMeetingMessage = function() {
    const messageInput = document.getElementById('meetingMessageInput');
    const message = messageInput.value.trim();
    
    if (message) {
        socket.emit('send-message', {
            message: message,
            type: 'text'
        });
        messageInput.value = '';
    }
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

// Add enhanced CSS for video layout
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(10px); }
        to { opacity: 1; transform: translateY(0); }
    }
    
    .video-container {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 15px;
        padding: 15px;
        align-items: start;
        background: #1a1a1a;
        min-height: 400px;
        border-radius: 8px;
    }
    
    .local-video {
        position: relative;
        background: #333;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 6px 12px rgba(0,0,0,0.3);
        border: 3px solid #0066ff;
    }
    
    .remote-video {
        position: relative;
        background: #333;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 6px 12px rgba(0,0,0,0.3);
        border: 3px solid #28a745;
        min-height: 250px;
    }
    
    .local-video video,
    .remote-video video {
        width: 100%;
        height: 100%;
        object-fit: cover;
        border-radius: 8px;
    }
    
    .video-label {
        position: absolute;
        bottom: 8px;
        left: 8px;
        background: rgba(0, 0, 0, 0.8);
        color: white;
        padding: 6px 10px;
        border-radius: 6px;
        font-size: 0.9em;
        font-weight: bold;
    }
    
    .video-status {
        position: absolute;
        top: 8px;
        right: 8px;
        display: flex;
        gap: 5px;
        background: rgba(0, 0, 0, 0.8);
        padding: 4px 8px;
        border-radius: 6px;
    }
    
    .video-indicator,
    .audio-indicator {
        font-size: 0.8em;
    }
    
    .participant-item {
        padding: 10px 12px;
        border-bottom: 1px solid #eee;
        display: flex;
        align-items: center;
        background: #f8f9fa;
        margin: 2px 0;
        border-radius: 4px;
    }
    
    .participant-item:before {
        content: "●";
        color: #28a745;
        margin-right: 10px;
        font-size: 0.9em;
    }
    
    @media (max-width: 768px) {
        .video-container {
            grid-template-columns: 1fr;
            gap: 10px;
            padding: 10px;
        }
        
        .local-video,
        .remote-video {
            min-height: 200px;
        }
    }
    
    /* Video grid animations */
    .remote-video {
        animation: slideIn 0.5s ease-out;
    }
    
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: scale(0.8) translateY(20px);
        }
        to {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }
`;
document.head.appendChild(style);