const mongoose = require('mongoose');

const caseSchema = new mongoose.Schema({
    caseNumber: {
        type: String,
        required: true,
        unique: true
    },
    firNumber: {
        type: String,
        required: true
    },
    policeStation: {
        type: String,
        required: true
    },
    district: {
        type: String,
        required: true
    },
    ioOfficer: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    ioName: {
        type: String,
        required: true
    },
    crimeType: {
        type: String,
        required: true
    },
    ipcSections: [{
        type: String,
        required: true
    }],
    dateOfIncident: {
        type: Date,
        required: true
    },
    dateOfFiling: {
        type: Date,
        required: true
    },
    placeOfOccurrence: {
        type: String,
        required: true
    },
    complainant: {
        name: String,
        address: String,
        contact: String
    },
 accused: [{
        name: String,
        address: String,
        age: Number,
        gender: String
    }],
    currentStatus: {
        type: String,
        enum: ['Under Investigation', 'Chargesheet Filed', 'Closed', 'Trial Ongoing'],
        default: 'Under Investigation'
    },
    chargesheetFiled: {
        type: Boolean,
        default: false
    },
    chargesheetDate: Date,
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});

caseSchema.index({ policeStation: 1, createdAt: -1 });
caseSchema.index({ ioOfficer: 1, createdAt: -1 });

module.exports = mongoose.model('Case', caseSchema);