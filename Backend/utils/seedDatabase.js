const User = require('../models/User');

const seedDefaultUsers = async () => {
    try {
        console.log('Starting to seed default users...');
        
        const defaultUsers = [
            {
                name: 'Investigating Officer',
                email: 'io@odishapolice.gov.in',
                badgeNumber: 'OP1001',
                password: 'password123',
                role: 'IO',
                policeStation: 'Bhubaneswar PS',
                district: 'Khordha'
            },
            {
                name: 'Station House Officer',
                email: 'iic@odishapolice.gov.in',
                badgeNumber: 'OP2001',
                password: 'password123',
                role: 'IIC',
                policeStation: 'Bhubaneswar PS',
                district: 'Khordha'
            },
            {
                name: 'DSP Circle Office',
                email: 'dsp@odishapolice.gov.in',
                badgeNumber: 'OP3001',
                password: 'password123',
                role: 'SDPO',
                policeStation: 'Bhubaneswar Circle',
                district: 'Khordha'
            },
            {
                name: 'Superintendent of Police',
                email: 'sp@odishapolice.gov.in',
                badgeNumber: 'OP4001',
                password: 'password123',
                role: 'SP',
                policeStation: 'SP Office',
                district: 'Khordha'
            },
            {
                name: 'System Administrator',
                email: 'admin@odishapolice.gov.in',
                badgeNumber: 'OP5001',
                password: 'password123',
                role: 'ADMIN',
                policeStation: 'Headquarters',
                district: 'Bhubaneswar'
            }
        ];

        let usersCreated = 0;
        
        for (const userData of defaultUsers) {
            const existingUser = await User.findOne({ email: userData.email });
            if (!existingUser) {
                await User.create(userData);
                console.log(`✅ Created user: ${userData.email} (${userData.role})`);
                usersCreated++;
            } else {
                console.log(`ℹ️ User already exists: ${userData.email}`);
            }
        }
        
        if (usersCreated === 0) {
            console.log('All default users already exist in the database.');
        } else {
            console.log(`✅ Successfully created ${usersCreated} default users`);
        }
        
    } catch (error) {
        console.error('❌ Error seeding default users:', error);
    }
};

module.exports = seedDefaultUsers;