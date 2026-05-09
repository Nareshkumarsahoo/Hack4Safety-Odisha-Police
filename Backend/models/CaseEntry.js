const mongoose = require('mongoose');

const caseEntrySchema = new mongoose.Schema({
    caseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Case',
        required: true
    },
    entryType: {
        type: String,
        enum: ['Investigation', 'Witness Statement', 'Seizure', 'Evidence', 'General'],
        required: true
    },
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    dateOfActivity: {
        type: Date,
        required: true
    },
    location: String,
    ioOfficer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    ioName: String,
    witnesses: [{
        name: String,
        address: String,
        statement: String,
        contact: String
    }],
    seizedItems: [{
        description: String,
        quantity: Number,
        unit: String,
        locationFound: String
    }],
    attachments: [{
        filename: String,
        cloudinaryUrl: String,
        publicId: String,
        uploadDate: {
            type: Date,
            default: Date.now
        }
    }],
    nextHearingDate: Date,
    isSigned: {
        type: Boolean,
        default: false
    },
    signedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    },
    signatureDate: Date
}, {
    timestamps: true
});

caseEntrySchema.index({ caseId: 1, createdAt: -1 });
caseEntrySchema.index({ dateOfActivity: -1 });

module.exports = mongoose.model('CaseEntry', caseEntrySchema);