const Evidence = require('../models/Evidence');
const Case = require('../models/Case');
const { generateEvidenceQR } = require('../utils/qrGenerator');
const cloudinary = require('../config/cloudinary');
const stream = require('stream');

// @desc    Add evidence
// @route   POST /api/evidence
// @access  Private
const addEvidence = async (req, res) => {
    try {
        const caseDoc = await Case.findById(req.body.caseId);
        if (!caseDoc) {
            return res.status(404).json({ message: 'Case not found' });
        }

        // Generate evidence ID
        const evidenceCount = await Evidence.countDocuments({ caseId: req.body.caseId });
        const evidenceId = `${caseDoc.caseNumber}-EVD-${(evidenceCount + 1).toString().padStart(3, '0')}`;

        // Generate QR code
        const qrCode = await generateEvidenceQR(evidenceId, caseDoc.caseNumber, req.body.description);

        const evidenceData = {
            ...req.body,
            evidenceId,
            qrCode,
            seizedBy: req.user._id
        };

        const evidence = await Evidence.create(evidenceData);
        
        // Populate before sending response
        await evidence.populate('seizedBy', 'name badgeNumber');
        await evidence.populate('caseId', 'caseNumber firNumber crimeType');

        res.status(201).json(evidence);
    } catch (error) {
        console.error('Error adding evidence:', error);
        res.status(400).json({ message: error.message });
    }
};

// @desc    Upload evidence file (image, video, document)
// @route   POST /api/evidence/:id/upload
// @access  Private
const uploadEvidenceFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: 'Please upload a file' });
        }

        const evidence = await Evidence.findById(req.params.id);
        if (!evidence) {
            return res.status(404).json({ message: 'Evidence not found' });
        }

        // Determine resource type based on file mimetype
        let resourceType = 'auto'; // Cloudinary will auto-detect
        if (req.file.mimetype.startsWith('image/')) {
            resourceType = 'image';
        } else if (req.file.mimetype.startsWith('video/')) {
            resourceType = 'video';
        } else if (req.file.mimetype.startsWith('application/') || req.file.mimetype.includes('document')) {
            resourceType = 'raw';
        }

        console.log('Uploading file to Cloudinary:', {
            originalName: req.file.originalname,
            mimetype: req.file.mimetype,
            resourceType: resourceType,
            size: req.file.size
        });

        // Upload to Cloudinary
        const result = await new Promise((resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
                {
                    resource_type: resourceType,
                    folder: `case_diary/evidence/${evidence.evidenceId}`,
                    public_id: `evidence_${evidence.evidenceId}_${Date.now()}`,
                    allowed_formats: ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'mp4', 'avi', 'mov', 'pdf', 'doc', 'docx', 'txt'],
                    format: resourceType === 'raw' ? undefined : 'auto'
                },
                (error, result) => {
                    if (error) {
                        console.error('Cloudinary upload error:', error);
                        reject(error);
                    } else {
                        resolve(result);
                    }
                }
            );

            // Create a buffer stream from the file buffer
            const bufferStream = new stream.PassThrough();
            bufferStream.end(req.file.buffer);
            bufferStream.pipe(uploadStream);
        });

        console.log('Cloudinary upload successful:', {
            url: result.secure_url,
            resource_type: result.resource_type,
            format: result.format
        });

        // Add file to appropriate array based on type
        const fileData = {
            cloudinaryUrl: result.secure_url,
            publicId: result.public_id,
            filename: req.file.originalname,
            fileType: req.file.mimetype,
            resourceType: result.resource_type,
            uploadedAt: new Date(),
            size: req.file.size,
            description: req.body.description || `Evidence file - ${req.file.originalname}`
        };

        if (result.resource_type === 'image') {
            evidence.photographs.push(fileData);
        } else if (result.resource_type === 'video') {
            if (!evidence.videos) evidence.videos = [];
            evidence.videos.push(fileData);
        } else if (result.resource_type === 'raw') {
            if (!evidence.documents) evidence.documents = [];
            evidence.documents.push(fileData);
        }

        await evidence.save();
        
        // Populate before sending response
        await evidence.populate('seizedBy', 'name badgeNumber');
        await evidence.populate('caseId', 'caseNumber firNumber crimeType');

        res.json({
            message: 'File uploaded successfully',
            evidence: evidence,
            uploadedFile: fileData
        });
    } catch (error) {
        console.error('Error uploading evidence file:', error);
        res.status(500).json({ 
            message: 'Failed to upload file',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

// @desc    Get evidence by case
// @route   GET /api/evidence/case/:caseId
// @access  Private
const getEvidenceByCase = async (req, res) => {
    try {
        const evidence = await Evidence.find({ caseId: req.params.caseId })
            .populate('seizedBy', 'name badgeNumber')
            .populate('caseId', 'caseNumber firNumber crimeType')
            .sort({ createdAt: -1 });

        res.json(evidence);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Get evidence by QR code
// @route   GET /api/evidence/qr/:qrData
// @access  Private
const getEvidenceByQR = async (req, res) => {
    try {
        const evidence = await Evidence.findOne({ qrCode: req.params.qrData })
            .populate('seizedBy', 'name badgeNumber')
            .populate('caseId', 'caseNumber firNumber crimeType');

        if (!evidence) {
            return res.status(404).json({ message: 'Evidence not found' });
        }

        res.json(evidence);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Update evidence location
// @route   PUT /api/evidence/:id/location
// @access  Private
const updateEvidenceLocation = async (req, res) => {
    try {
        const { currentLocation } = req.body;
        
        const evidence = await Evidence.findByIdAndUpdate(
            req.params.id,
            { currentLocation },
            { new: true, runValidators: true }
        )
        .populate('seizedBy', 'name badgeNumber')
        .populate('caseId', 'caseNumber firNumber crimeType');

        if (!evidence) {
            return res.status(404).json({ message: 'Evidence not found' });
        }

        res.json(evidence);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete evidence file
// @route   DELETE /api/evidence/:id/files/:fileId
// @access  Private
const deleteEvidenceFile = async (req, res) => {
    try {
        const evidence = await Evidence.findById(req.params.id);
        if (!evidence) {
            return res.status(404).json({ message: 'Evidence not found' });
        }

        const { fileId } = req.params;
        let fileDeleted = false;
        let publicId = '';

        // Search in photographs
        const photoIndex = evidence.photographs.findIndex(photo => photo._id.toString() === fileId);
        if (photoIndex > -1) {
            publicId = evidence.photographs[photoIndex].publicId;
            evidence.photographs.splice(photoIndex, 1);
            fileDeleted = true;
        }

        // Search in videos
        if (!fileDeleted && evidence.videos) {
            const videoIndex = evidence.videos.findIndex(video => video._id.toString() === fileId);
            if (videoIndex > -1) {
                publicId = evidence.videos[videoIndex].publicId;
                evidence.videos.splice(videoIndex, 1);
                fileDeleted = true;
            }
        }

        // Search in documents
        if (!fileDeleted && evidence.documents) {
            const docIndex = evidence.documents.findIndex(doc => doc._id.toString() === fileId);
            if (docIndex > -1) {
                publicId = evidence.documents[docIndex].publicId;
                evidence.documents.splice(docIndex, 1);
                fileDeleted = true;
            }
        }

        if (!fileDeleted) {
            return res.status(404).json({ message: 'File not found' });
        }

        // Delete from Cloudinary
        if (publicId) {
            try {
                await cloudinary.uploader.destroy(publicId);
                console.log('File deleted from Cloudinary:', publicId);
            } catch (cloudinaryError) {
                console.error('Error deleting from Cloudinary:', cloudinaryError);
                // Continue even if Cloudinary deletion fails
            }
        }

        await evidence.save();
        
        // Populate before sending response
        await evidence.populate('seizedBy', 'name badgeNumber');
        await evidence.populate('caseId', 'caseNumber firNumber crimeType');

        res.json({
            message: 'File deleted successfully',
            evidence: evidence
        });
    } catch (error) {
        console.error('Error deleting evidence file:', error);
        res.status(500).json({ 
            message: 'Failed to delete file',
            error: process.env.NODE_ENV === 'development' ? error.message : undefined
        });
    }
};

module.exports = {
    addEvidence,
    uploadEvidenceFile,
    getEvidenceByCase,
    getEvidenceByQR,
    updateEvidenceLocation,
    deleteEvidenceFile
};