const Case = require('../models/Case');
const CaseEntry = require('../models/CaseEntry');
const Evidence = require('../models/Evidence');
const Reminder = require('../models/Reminder');
const { getDashboardStats } = require('../utils/analytics');

// @desc    Get dashboard statistics
// @route   GET /api/dashboard/stats
// @access  Private
const getDashboardStatistics = async (req, res) => {
    try {
        const stats = await getDashboardStats(req.user);
        res.json(stats);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get pending reminders
// @route   GET /api/dashboard/reminders
// @access  Private
const getReminders = async (req, res) => {
    try {
        let query = { isCompleted: false };
        
        if (req.user.role === 'IO') {
            query.assignedTo = req.user._id;
        } else if (req.user.role === 'IIC') {
            // Get cases from this police station and then find reminders for those cases
            const cases = await Case.find({ policeStation: req.user.policeStation }).select('_id');
            const caseIds = cases.map(caseDoc => caseDoc._id);
            query.caseId = { $in: caseIds };
        }

        const reminders = await Reminder.find(query)
            .populate('caseId', 'caseNumber firNumber crimeType')
            .populate('assignedTo', 'name badgeNumber')
            .sort({ dueDate: 1, priority: -1 });

        res.json(reminders);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get recent activities
// @route   GET /api/dashboard/activities
// @access  Private
const getRecentActivities = async (req, res) => {
    try {
        let caseQuery = {};
        
        if (req.user.role === 'IO') {
            caseQuery.ioOfficer = req.user._id;
        } else if (req.user.role === 'IIC') {
            caseQuery.policeStation = req.user.policeStation;
        }

        const cases = await Case.find(caseQuery).select('_id');
        const caseIds = cases.map(caseDoc => caseDoc._id);

        const activities = await CaseEntry.find({ caseId: { $in: caseIds } })
            .populate('caseId', 'caseNumber firNumber')
            .populate('ioOfficer', 'name badgeNumber')
            .sort({ createdAt: -1 })
            .limit(20);

        res.json(activities);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    getDashboardStatistics,
    getReminders,
    getRecentActivities
};