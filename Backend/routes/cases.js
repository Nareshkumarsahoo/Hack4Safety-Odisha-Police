const express = require('express');
const {
    createCase,
    getCases,
    getCase,
    addCaseEntry,
    getCaseEntries,
    updateCaseStatus
} = require('../controllers/caseController');
const { protect, authorize } = require('../middleware/auth');
const router = express.Router();

router.route('/')
    .post(protect, authorize('IO', 'IIC'), createCase)
    .get(protect, getCases);

router.route('/:id')
    .get(protect, getCase);

// Add case entry
router.post('/:id/entries', protect, authorize('IO', 'IIC'), addCaseEntry);

// Update case status
router.put('/:id/status', protect, authorize('IO', 'IIC', 'SDPO', 'SP'), updateCaseStatus);

router.route('/:id/entries')
    .post(protect, authorize('IO', 'IIC'), addCaseEntry)
    .get(protect, getCaseEntries);

router.route('/:id/status')
    .put(protect, authorize('IO', 'IIC', 'SDPO', 'SP'), updateCaseStatus);

module.exports = router;