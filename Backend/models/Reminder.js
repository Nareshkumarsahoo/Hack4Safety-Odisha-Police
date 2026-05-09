const mongoose = require('mongoose');

const reminderSchema = new mongoose.Schema({
    caseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Case',
        required: true
    },
    type: {
        type: String,
        enum: ['No Entry', 'Chargesheet Due', 'Hearing Date', 'Evidence Pending', 'Review Required'],
        required: true
    },
    title: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    dueDate: {
        type: Date,
        required: true
    },
    priority: {
        type: String,
        enum: ['Low', 'Medium', 'High'],
        default: 'Medium'
    },
    assignedTo: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }],
    isCompleted: {
        type: Boolean,
        default: false
    },
    completedAt: Date,
    completedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
}, {
    timestamps: true
});

reminderSchema.index({ assignedTo: 1, isCompleted: 1 });
reminderSchema.index({ dueDate: 1 });

module.exports = mongoose.model('Reminder', reminderSchema);