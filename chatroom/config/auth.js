// Authentication configuration
module.exports = {
    // Session configuration
    session: {
        secret: process.env.SESSION_SECRET || 'police-secure-session-key-2024',
        maxAge: 60 * 60 * 1000 // 1 hour
    },
    
    // Rate limiting configuration
    rateLimit: {
        windowMs: 15 * 60 * 1000, // 15 minutes
        max: 100 // limit each IP to 100 requests per windowMs
    },
    
    // Room configuration
    rooms: {
        maxParticipants: 20,
        messageHistorySize: 100,
        idleTimeout: 30 * 60 * 1000 // 30 minutes
    }
};