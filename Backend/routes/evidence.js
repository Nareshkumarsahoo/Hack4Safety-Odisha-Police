const express = require('express');
const {
    addEvidence,
    uploadEvidenceFile,
    getEvidenceByCase,
    getEvidenceByQR,
    updateEvidenceLocation,
    deleteEvidenceFile
} = require('../controllers/evidenceController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');
const router = express.Router();

router.route('/')
    .post(protect, authorize('IO', 'IIC'), addEvidence);

router.route('/case/:caseId')
    .get(protect, getEvidenceByCase);

router.route('/qr/:qrData')
    .get(protect, getEvidenceByQR);

router.route('/:id/upload')
    .post(protect, authorize('IO', 'IIC'), upload.single('file'), uploadEvidenceFile);

router.route('/:id/location')
    .put(protect, authorize('IO', 'IIC'), updateEvidenceLocation);

router.route('/:id/files/:fileId')
    .delete(protect, authorize('IO', 'IIC'), deleteEvidenceFile);

module.exports = router;