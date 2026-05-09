// utils/seedDatabase.js
const User = require('../models/User');

const seedDefaultUsers = async () => {
    try {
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

        for (const userData of defaultUsers) {
            const existingUser = await User.findOne({ email: userData.email });
            if (!existingUser) {
                await User.create(userData);
                console.log(`Created user: ${userData.email}`);
            }
        }
        
        console.log('Default users setup completed');
    } catch (error) {
        console.error('Error seeding default users:', error);
    }
};

module.exports = seedDefaultUsers;