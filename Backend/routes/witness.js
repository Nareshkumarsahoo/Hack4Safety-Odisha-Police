// routes/witness.js
const express = require('express');
const router = express.Router();
const Witness = require('../models/Witness');
const Case = require('../models/Case');

// @desc    Get all witnesses
// @route   GET /api/witnesses
// @access  Public (for now, add auth later)
router.get('/', async (req, res) => {
  try {
    const witnesses = await Witness.find({ isActive: true })
      .populate('addedBy', 'name badgeNumber')
      .populate('statementRecordedBy', 'name badgeNumber')
      .populate('caseId', 'caseNumber firNumber crimeType')
      .sort({ createdAt: -1 });
    
    res.status(200).json({ 
      success: true, 
      data: witnesses 
    });
  } catch (error) {
    console.error('Get witnesses error:', error);
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching witnesses',
      error: error.message 
    });
  }
});

// @desc    Get witness by ID
// @route   GET /api/witnesses/:id
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const witness = await Witness.findById(req.params.id)
      .populate('addedBy', 'name badgeNumber')
      .populate('statementRecordedBy', 'name badgeNumber')
      .populate('caseId', 'caseNumber firNumber crimeType');

    if (!witness) {
      return res.status(404).json({
        success: false,
        message: 'Witness not found'
      });
    }

    res.json({
      success: true,
      data: witness
    });
  } catch (error) {
    console.error('Get witness error:', error);
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Witness not found'
      });
    }
    res.status(500).json({
      success: false,
      message: 'Server error while fetching witness',
      error: error.message
    });
  }
});

// @desc    Create new witness
// @route   POST /api/witnesses
// @access  Public
router.post('/', async (req, res) => {
  try {
    const { caseNumber, ...witnessData } = req.body;

    // Find the case to validate and get case details
    let caseId = null;
    let firNumber = '';
    let policeStation = '';
    let district = '';

    if (caseNumber) {
      const caseDoc = await Case.findOne({ caseNumber, isActive: true });
      if (caseDoc) {
        caseId = caseDoc._id;
        firNumber = caseDoc.firNumber;
        policeStation = caseDoc.policeStation;
        district = caseDoc.district;
      }
    }

    // Create witness
    const witness = new Witness({
      ...witnessData,
      caseId,
      caseNumber,
      firNumber,
      policeStation,
      district,
      lastContacted: new Date()
    });

    const savedWitness = await witness.save();

    // Populate the response
    await savedWitness.populate('addedBy', 'name badgeNumber');
    await savedWitness.populate('statementRecordedBy', 'name badgeNumber');
    await savedWitness.populate('caseId', 'caseNumber firNumber crimeType');

    res.status(201).json({
      success: true,
      message: 'Witness created successfully',
      data: savedWitness
    });
  } catch (error) {
    console.error('Create witness error:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while creating witness',
      error: error.message
    });
  }
});

// @desc    Update witness
// @route   PUT /api/witnesses/:id
// @access  Public
router.put('/:id', async (req, res) => {
  try {
    let witness = await Witness.findById(req.params.id);

    if (!witness) {
      return res.status(404).json({
        success: false,
        message: 'Witness not found'
      });
    }

    // If case number is being updated, validate new case
    if (req.body.caseNumber && req.body.caseNumber !== witness.caseNumber) {
      const newCase = await Case.findOne({ 
        caseNumber: req.body.caseNumber, 
        isActive: true 
      });
      
      if (newCase) {
        req.body.caseId = newCase._id;
        req.body.firNumber = newCase.firNumber;
        req.body.policeStation = newCase.policeStation;
        req.body.district = newCase.district;
      }
    }

    // Update lastContacted if status is changing to contacted
    if (req.body.status === 'Contacted' && witness.status !== 'Contacted') {
      req.body.lastContacted = new Date();
    }

    witness = await Witness.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: new Date() },
      { new: true, runValidators: true }
    )
      .populate('addedBy', 'name badgeNumber')
      .populate('statementRecordedBy', 'name badgeNumber')
      .populate('caseId', 'caseNumber firNumber crimeType');

    res.json({
      success: true,
      message: 'Witness updated successfully',
      data: witness
    });
  } catch (error) {
    console.error('Update witness error:', error);
    
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors
      });
    }

    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Witness not found'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while updating witness',
      error: error.message
    });
  }
});

// @desc    Delete witness (soft delete)
// @route   DELETE /api/witnesses/:id
// @access  Public
router.delete('/:id', async (req, res) => {
  try {
    const witness = await Witness.findById(req.params.id);

    if (!witness) {
      return res.status(404).json({
        success: false,
        message: 'Witness not found'
      });
    }

    // Soft delete by setting isActive to false
    await Witness.findByIdAndUpdate(
      req.params.id,
      { 
        isActive: false,
        updatedAt: new Date()
      }
    );

    res.json({
      success: true,
      message: 'Witness deleted successfully'
    });
  } catch (error) {
    console.error('Delete witness error:', error);
    
    if (error.kind === 'ObjectId') {
      return res.status(404).json({
        success: false,
        message: 'Witness not found'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Server error while deleting witness',
      error: error.message
    });
  }
});

// @desc    Get witness statistics
// @route   GET /api/witnesses/stats/overview
// @access  Public
router.get('/stats/overview', async (req, res) => {
  try {
    const filter = { isActive: true };

    const stats = await Witness.aggregate([
      { $match: filter },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          highPriority: {
            $sum: { $cond: [{ $eq: ['$priority', 'High'] }, 1, 0] }
          },
          criticalPriority: {
            $sum: { $cond: [{ $eq: ['$priority', 'Critical'] }, 1, 0] }
          }
        }
      }
    ]);

    const totalWitnesses = await Witness.countDocuments(filter);
    const statementRecorded = await Witness.countDocuments({ 
      ...filter, 
      status: 'Statement Recorded' 
    });
    const criticalWitnesses = await Witness.countDocuments({ 
      ...filter, 
      priority: 'Critical' 
    });

    res.json({
      success: true,
      data: {
        totalWitnesses,
        statementRecorded,
        criticalWitnesses,
        statusBreakdown: stats
      }
    });
  } catch (error) {
    console.error('Get witness stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching witness statistics',
      error: error.message
    });
  }
});

// @desc    Get witnesses by case
// @route   GET /api/witnesses/case/:caseNumber
// @access  Public
router.get('/case/:caseNumber', async (req, res) => {
  try {
    const { caseNumber } = req.params;

    const witnesses = await Witness.find({
      caseNumber,
      isActive: true
    })
      .populate('addedBy', 'name badgeNumber')
      .populate('statementRecordedBy', 'name badgeNumber')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: witnesses,
      count: witnesses.length
    });
  } catch (error) {
    console.error('Get witnesses by case error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error while fetching witnesses for case',
      error: error.message
    });
  }
});

module.exports = router;