const Case = require('../models/Case');
const CaseEntry = require('../models/CaseEntry');
const Reminder = require('../models/Reminder');

// @desc    Create new case
// @route   POST /api/cases
// @access  Private
const createCase = async (req, res) => {
    try {
        console.log('Creating case - User:', req.user?.email);
        console.log('Case data received:', req.body);

        // Validate required fields
        const requiredFields = ['caseNumber', 'firNumber', 'crimeType', 'ipcSections', 'dateOfIncident', 'placeOfOccurrence'];
        const missingFields = requiredFields.filter(field => !req.body[field]);
        
        if (missingFields.length > 0) {
            return res.status(400).json({
                message: `Missing required fields: ${missingFields.join(', ')}`
            });
        }

        // Check if case number already exists
        const existingCase = await Case.findOne({ caseNumber: req.body.caseNumber });
        if (existingCase) {
            return res.status(400).json({
                message: 'Case number already exists'
            });
        }

        const caseData = {
            ...req.body,
            ioOfficer: req.user._id,
            ioName: req.user.name,
            policeStation: req.user.policeStation,
            district: req.user.district,
            dateOfFiling: req.body.dateOfFiling || new Date()
        };

        console.log('Creating case with data:', caseData);

        const newCase = await Case.create(caseData);
        console.log('Case created successfully:', newCase._id);

        // Create initial case entry
        try {
            await CaseEntry.create({
                caseId: newCase._id,
                entryType: 'General',
                title: 'Case Registered',
                description: `FIR ${caseData.firNumber} registered for investigation. Crime Type: ${caseData.crimeType}. IPC Sections: ${Array.isArray(caseData.ipcSections) ? caseData.ipcSections.join(', ') : caseData.ipcSections}`,
                dateOfActivity: new Date(),
                ioOfficer: req.user._id,
                ioName: req.user.name,
                location: caseData.placeOfOccurrence
            });
            console.log('Initial case entry created');
        } catch (entryError) {
            console.error('Failed to create initial case entry:', entryError);
            // Don't fail the whole request if entry creation fails
        }

        // Populate the response
        const populatedCase = await Case.findById(newCase._id)
            .populate('ioOfficer', 'name badgeNumber');

        res.status(201).json(populatedCase);
    } catch (error) {
        console.error('Error creating case:', error);
        
        // MongoDB duplicate key error
        if (error.code === 11000) {
            return res.status(400).json({
                message: 'Case number or FIR number already exists'
            });
        }
        
        // MongoDB validation error
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                message: 'Validation failed',
                errors: errors
            });
        }

        res.status(500).json({ 
            message: 'Server error while creating case',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// @desc    Get all cases with filters
// @route   GET /api/cases
// @access  Private
const getCases = async (req, res) => {
    try {
        const { page = 1, limit = 10, status, crimeType, policeStation, search } = req.query;
        
        let query = {};
        
        // Role-based filtering
        if (req.user.role === 'IO') {
            query.ioOfficer = req.user._id;
        } else if (req.user.role === 'IIC') {
            query.policeStation = req.user.policeStation;
        } else if (req.user.role === 'SDPO') {
            query.district = req.user.district;
        }

        // Additional filters
        if (status) query.currentStatus = status;
        if (crimeType) query.crimeType = crimeType;
        if (policeStation && (req.user.role === 'SP' || req.user.role === 'ADMIN')) {
            query.policeStation = policeStation;
        }

        // Search functionality
        if (search) {
            query.$or = [
                { caseNumber: { $regex: search, $options: 'i' } },
                { firNumber: { $regex: search, $options: 'i' } },
                { crimeType: { $regex: search, $options: 'i' } },
                { 'complainant.name': { $regex: search, $options: 'i' } }
            ];
        }

        const cases = await Case.find(query)
            .populate('ioOfficer', 'name badgeNumber')
            .sort({ createdAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit);

        const total = await Case.countDocuments(query);

        res.json({
            cases,
            totalPages: Math.ceil(total / limit),
            currentPage: parseInt(page),
            total
        });
    } catch (error) {
        console.error('Error fetching cases:', error);
        res.status(500).json({ 
            message: 'Server error while fetching cases',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// @desc    Get single case
// @route   GET /api/cases/:id
// @access  Private
const getCase = async (req, res) => {
    try {
        const caseDoc = await Case.findById(req.params.id)
            .populate('ioOfficer', 'name badgeNumber email');

        if (!caseDoc) {
            return res.status(404).json({ message: 'Case not found' });
        }

        res.json(caseDoc);
    } catch (error) {
        console.error('Error fetching case:', error);
        if (error.name === 'CastError') {
            return res.status(400).json({ message: 'Invalid case ID' });
        }
        res.status(500).json({ 
            message: 'Server error while fetching case',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// @desc    Add case diary entry
// @route   POST /api/cases/:id/entries
// @access  Private
const addCaseEntry = async (req, res) => {
    try {
        console.log('Adding case entry for case:', req.params.id);
        console.log('Entry data:', req.body);
        console.log('User:', req.user?.email);

        const caseDoc = await Case.findById(req.params.id);
        
        if (!caseDoc) {
            return res.status(404).json({ message: 'Case not found' });
        }

        // Validate required fields
        const requiredFields = ['entryType', 'title', 'description', 'dateOfActivity'];
        const missingFields = requiredFields.filter(field => !req.body[field]);
        
        if (missingFields.length > 0) {
            return res.status(400).json({
                message: `Missing required fields: ${missingFields.join(', ')}`
            });
        }

        const entryData = {
            ...req.body,
            caseId: req.params.id,
            ioOfficer: req.user._id,
            ioName: req.user.name
        };

        // Convert date string to Date object if needed
        if (typeof entryData.dateOfActivity === 'string') {
            entryData.dateOfActivity = new Date(entryData.dateOfActivity);
        }

        const entry = await CaseEntry.create(entryData);
        
        // Populate before sending response
        await entry.populate('ioOfficer', 'name badgeNumber');

        console.log('Case entry created successfully:', entry._id);

        res.status(201).json(entry);
    } catch (error) {
        console.error('Error adding case entry:', error);
        
        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                message: 'Validation failed',
                errors: errors
            });
        }

        if (error.name === 'CastError') {
            return res.status(400).json({ message: 'Invalid case ID' });
        }

        res.status(500).json({ 
            message: 'Server error while adding case entry',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// @desc    Get case diary entries
// @route   GET /api/cases/:id/entries
// @access  Private
const getCaseEntries = async (req, res) => {
    try {
        const caseDoc = await Case.findById(req.params.id);
        if (!caseDoc) {
            return res.status(404).json({ message: 'Case not found' });
        }

        const entries = await CaseEntry.find({ caseId: req.params.id })
            .populate('ioOfficer', 'name badgeNumber')
            .sort({ dateOfActivity: -1, createdAt: -1 });

        res.json(entries);
    } catch (error) {
        console.error('Error fetching case entries:', error);
        if (error.name === 'CastError') {
            return res.status(400).json({ message: 'Invalid case ID' });
        }
        res.status(500).json({ 
            message: 'Server error while fetching case entries',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// @desc    Update case status
// @route   PUT /api/cases/:id/status
// @access  Private
const updateCaseStatus = async (req, res) => {
    try {
        console.log('Updating case status for case:', req.params.id);
        console.log('Status data:', req.body);
        console.log('User:', req.user?.email);

        const { status, chargesheetFiled, chargesheetDate } = req.body;
        
        // Validate status
        const validStatuses = ['Under Investigation', 'Chargesheet Filed', 'Closed', 'Trial Ongoing'];
        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({
                message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`
            });
        }

        const updateData = {};
        if (status) updateData.currentStatus = status;
        if (chargesheetFiled !== undefined) {
            updateData.chargesheetFiled = chargesheetFiled;
            if (chargesheetFiled) {
                updateData.chargesheetDate = chargesheetDate ? new Date(chargesheetDate) : new Date();
            } else {
                updateData.chargesheetDate = null;
            }
        }

        const updatedCase = await Case.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true, runValidators: true }
        ).populate('ioOfficer', 'name badgeNumber');

        if (!updatedCase) {
            return res.status(404).json({ message: 'Case not found' });
        }

        console.log('Case status updated successfully');

        // Create a diary entry for status change
        try {
            await CaseEntry.create({
                caseId: req.params.id,
                entryType: 'General',
                title: 'Case Status Updated',
                description: `Case status changed to: ${status || updatedCase.currentStatus}. Chargesheet filed: ${chargesheetFiled ? 'Yes' : 'No'}`,
                dateOfActivity: new Date(),
                ioOfficer: req.user._id,
                ioName: req.user.name
            });
        } catch (entryError) {
            console.error('Failed to create status change entry:', entryError);
        }

        res.json(updatedCase);
    } catch (error) {
        console.error('Error updating case status:', error);
        
        if (error.name === 'CastError') {
            return res.status(400).json({ message: 'Invalid case ID' });
        }

        if (error.name === 'ValidationError') {
            const errors = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                message: 'Validation failed',
                errors: errors
            });
        }

        res.status(500).json({ 
            message: 'Server error while updating case status',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// @desc    Delete case (optional - for admin use)
// @route   DELETE /api/cases/:id
// @access  Private (Admin only)
const deleteCase = async (req, res) => {
    try {
        const caseDoc = await Case.findById(req.params.id);
        
        if (!caseDoc) {
            return res.status(404).json({ message: 'Case not found' });
        }

        // Check if user has permission to delete (only admin or same IO)
        if (req.user.role !== 'ADMIN' && caseDoc.ioOfficer.toString() !== req.user._id.toString()) {
            return res.status(403).json({ 
                message: 'Not authorized to delete this case' 
            });
        }

        // Also delete related entries
        await CaseEntry.deleteMany({ caseId: req.params.id });
        await Case.findByIdAndDelete(req.params.id);

        res.json({ message: 'Case deleted successfully' });
    } catch (error) {
        console.error('Error deleting case:', error);
        res.status(500).json({ 
            message: 'Server error while deleting case',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

module.exports = {
    createCase,
    getCases,
    getCase,
    addCaseEntry,
    getCaseEntries,
    updateCaseStatus,
    deleteCase
};