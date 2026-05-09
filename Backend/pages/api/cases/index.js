// pages/api/cases/index.js
import dbConnect from '../../../lib/dbConnect';
import Case from '../../../models/Case';

export default async function handler(req, res) {
  const { method } = req;

  await dbConnect();

  try {
    switch (method) {
      case 'GET':
        try {
          // Get query parameters for filtering
          const { 
            status, 
            crimeType, 
            policeStation,
            district,
            page = 1, 
            limit = 50,
            search 
          } = req.query;

          // Build filter object
          const filter = { isActive: true };

          // Add search filter
          if (search) {
            filter.$or = [
              { caseNumber: { $regex: search, $options: 'i' } },
              { firNumber: { $regex: search, $options: 'i' } },
              { crimeType: { $regex: search, $options: 'i' } },
              { 'complainant.name': { $regex: search, $options: 'i' } }
            ];
          }

          // Add status filter
          if (status && status !== 'all') {
            filter.currentStatus = status;
          }

          // Add crime type filter
          if (crimeType && crimeType !== 'all') {
            filter.crimeType = crimeType;
          }

          // Add police station filter
          if (policeStation && policeStation !== 'all') {
            filter.policeStation = policeStation;
          }

          // Add district filter
          if (district && district !== 'all') {
            filter.district = district;
          }

          // Calculate pagination
          const pageNum = parseInt(page);
          const limitNum = parseInt(limit);
          const skip = (pageNum - 1) * limitNum;

          // Execute query with pagination
          const cases = await Case.find(filter)
            .populate('ioOfficer', 'name badgeNumber role')
            .select('caseNumber firNumber policeStation district crimeType ipcSections dateOfIncident dateOfFiling placeOfOccurrence complainant currentStatus chargesheetFiled')
            .sort({ createdAt: -1 })
            .limit(limitNum)
            .skip(skip);

          // Get total count for pagination
          const total = await Case.countDocuments(filter);

          // Get unique values for filters
          const crimeTypes = await Case.distinct('crimeType', { isActive: true });
          const policeStations = await Case.distinct('policeStation', { isActive: true });
          const districts = await Case.distinct('district', { isActive: true });

          res.status(200).json({
            success: true,
            data: cases,
            pagination: {
              currentPage: pageNum,
              totalPages: Math.ceil(total / limitNum),
              totalCases: total,
              hasNext: pageNum < Math.ceil(total / limitNum),
              hasPrev: pageNum > 1
            },
            filters: {
              crimeTypes: crimeTypes.filter(Boolean),
              policeStations: policeStations.filter(Boolean),
              districts: districts.filter(Boolean)
            }
          });

        } catch (error) {
          console.error('Error fetching cases:', error);
          res.status(500).json({
            success: false,
            message: 'Error fetching cases from database',
            error: error.message
          });
        }
        break;

      case 'POST':
        try {
          const caseData = req.body;
          
          // Validate required fields
          const requiredFields = ['caseNumber', 'firNumber', 'policeStation', 'district', 'crimeType', 'dateOfIncident', 'dateOfFiling'];
          const missingFields = requiredFields.filter(field => !caseData[field]);
          
          if (missingFields.length > 0) {
            return res.status(400).json({
              success: false,
              message: `Missing required fields: ${missingFields.join(', ')}`
            });
          }

          // Check if case number already exists
          const existingCase = await Case.findOne({ caseNumber: caseData.caseNumber });
          if (existingCase) {
            return res.status(400).json({
              success: false,
              message: 'Case number already exists'
            });
          }

          const newCase = new Case(caseData);
          const savedCase = await newCase.save();

          await savedCase.populate('ioOfficer', 'name badgeNumber role');

          res.status(201).json({
            success: true,
            message: 'Case created successfully',
            data: savedCase
          });

        } catch (error) {
          console.error('Error creating case:', error);
          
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
            message: 'Error creating case',
            error: error.message
          });
        }
        break;

      default:
        res.setHeader('Allow', ['GET', 'POST']);
        res.status(405).json({
          success: false,
          message: `Method ${method} not allowed`
        });
        break;
    }
  } catch (error) {
    console.error('API Error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error',
      error: error.message
    });
  }
}