const mongoose = require('mongoose');

const evidenceSchema = new mongoose.Schema({
    caseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Case',
        required: true
    },
    evidenceId: {
        type: String,
        required: true,
        unique: true
    },
    description: {
        type: String,
        required: true
    },
    type: {
        type: String,
        enum: ['Document', 'Weapon', 'Electronic', 'Clothing', 'Drugs', 'Other'],
        required: true
    },
    seizedFrom: String,
    seizedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    seizedDate: {
        type: Date,
        required: true
    },
    locationFound: String,
    currentLocation: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        default: 1
    },
    unit: String,
    condition: String,
    photographs: [{
        cloudinaryUrl: String,
        publicId: String,
        filename: String,
        fileType: String,
        resourceType: String,
        description: String,
        size: Number,
        uploadedAt: {
            type: Date,
            default: Date.now
        }
    }],
    videos: [{
        cloudinaryUrl: String,
        publicId: String,
        filename: String,
        fileType: String,
        resourceType: String,
        description: String,
        size: Number,
        duration: Number,
        uploadedAt: {
            type: Date,
            default: Date.now
        }
    }],
    documents: [{
        cloudinaryUrl: String,
        publicId: String,
        filename: String,
        fileType: String,
        resourceType: String,
        description: String,
        size: Number,
        uploadedAt: {
            type: Date,
            default: Date.now
        }
    }],
    qrCode: {
        type: String,
        required: true
    },
    isDisposed: {
        type: Boolean,
        default: false
    },
    disposalDate: Date,
    disposalReason: String
}, {
    timestamps: true
});

evidenceSchema.index({ caseId: 1 });
evidenceSchema.index({ evidenceId: 1 });
evidenceSchema.index({ qrCode: 1 });

module.exports = mongoose.model('Evidence', evidenceSchema);