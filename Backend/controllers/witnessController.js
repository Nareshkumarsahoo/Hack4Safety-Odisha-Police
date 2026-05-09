// controllers/witnessController.js
const Witness = require('../models/Witness');
const Case = require('../models/Case');

// Create new witness
exports.createWitness = async (req, res) => {
  try {
    const caseData = await Case.findOne({ caseNumber: req.body.caseNumber });
    if (!caseData) {
      return res.status(404).json({ message: 'Case not found' });
    }

    const witnessData = {
      ...req.body,
      caseId: caseData._id,
      firNumber: caseData.firNumber,
      policeStation: caseData.policeStation,
      district: caseData.district,
      addedBy: req.user._id
    };

    const witness = new Witness(witnessData);
    await witness.save();
    
    await witness.populate('addedBy', 'name badgeNumber');
    await witness.populate('statementRecordedBy', 'name badgeNumber');

    res.status(201).json({
      success: true,
      data: witness
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};

// Get witnesses by case number
exports.getWitnessesByCase = async (req, res) => {
  try {
    const witnesses = await Witness.findByCaseNumber(req.params.caseNumber);
    res.json({
      success: true,
      data: witnesses,
      count: witnesses.length
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Get witness statistics
exports.getWitnessStats = async (req, res) => {
  try {
    const policeStation = req.user.role !== 'ADMIN' ? req.user.policeStation : null;
    const stats = await Witness.getWitnessStats(policeStation);
    
    res.json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};