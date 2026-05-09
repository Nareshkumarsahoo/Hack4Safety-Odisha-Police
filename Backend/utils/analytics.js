const Case = require('../models/Case');
const CaseEntry = require('../models/CaseEntry');
const Evidence = require('../models/Evidence');

const getDashboardStats = async (user) => {
    const query = {};
    
    // Filter based on user role
    if (user.role === 'IO') {
        query.ioOfficer = user._id;
    } else if (user.role === 'IIC') {
        query.policeStation = user.policeStation;
    } else if (user.role === 'SDPO') {
        // SDPO oversees multiple police stations - you might need additional logic here
        query.district = user.district;
    }
    // SP and ADMIN can see all data

    const totalCases = await Case.countDocuments(query);
    const underInvestigation = await Case.countDocuments({ ...query, currentStatus: 'Under Investigation' });
    const chargesheetFiled = await Case.countDocuments({ ...query, chargesheetFiled: true });
    const closedCases = await Case.countDocuments({ ...query, currentStatus: 'Closed' });

    // Cases by crime type
    const casesByType = await Case.aggregate([
        { $match: query },
        { $group: { _id: '$crimeType', count: { $sum: 1 } } },
        { $sort: { count: -1 } }
    ]);

    // Monthly case registration trend
    const monthlyTrend = await Case.aggregate([
        { $match: query },
        {
            $group: {
                _id: {
                    year: { $year: '$createdAt' },
                    month: { $month: '$createdAt' }
                },
                count: { $sum: 1 }
            }
        },
        { $sort: { '_id.year': 1, '_id.month': 1 } },
        { $limit: 12 }
    ]);

    return {
        totalCases,
        underInvestigation,
        chargesheetFiled,
        closedCases,
        casesByType,
        monthlyTrend
    };
};

module.exports = {
    getDashboardStats
};