const express = require('express');
const {
    getDashboardStatistics,
    getReminders,
    getRecentActivities
} = require('../controllers/dashboardController');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.get('/stats', protect, getDashboardStatistics);
router.get('/reminders', protect, getReminders);
router.get('/activities', protect, getRecentActivities);

module.exports = router;