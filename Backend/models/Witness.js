// models/Witness.js
const mongoose = require('mongoose');

const witnessSchema = new mongoose.Schema({
  // Personal Information
  name: {
    type: String,
    required: [true, 'Witness name is required'],
    trim: true
  },
  contact: {
    type: String,
    required: [true, 'Contact number is required'],
    trim: true
  },
  email: {
    type: String,
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  address: {
    type: String,
    required: [true, 'Address is required'],
    trim: true
  },
  age: {
    type: Number,
    min: 1,
    max: 120
  },
  gender: {
    type: String,
    enum: ['Male', 'Female', 'Other'],
    required: true
  },
  occupation: {
    type: String,
    trim: true
  },

  // Case Reference
  caseNumber: {
    type: String,
    required: [true, 'Case number is required'],
    ref: 'Case',
    index: true
  },
  caseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Case',
    required: true,
    index: true
  },
  firNumber: {
    type: String,
    required: [true, 'FIR number is required'],
    index: true
  },

  // Witness Statement & Details
  statement: {
    type: String,
    required: [true, 'Witness statement is required'],
    trim: true
  },
  statementDate: {
    type: Date,
    required: true,
    default: Date.now
  },
  statementRecordedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  statementLocation: {
    type: String,
    required: true,
    trim: true
  },

  // Witness Category & Type
  witnessType: {
    type: String,
    enum: ['Eye Witness', 'Hearsay Witness', 'Expert Witness', 'Character Witness', 'Complainant', 'Other'],
    default: 'Eye Witness'
  },
  relationshipToAccused: {
    type: String,
    enum: ['Family', 'Friend', 'Neighbor', 'Colleague', 'Stranger', 'Business', 'Other'],
    default: 'Stranger'
  },
  relationshipToVictim: {
    type: String,
    enum: ['Family', 'Friend', 'Neighbor', 'Colleague', 'Stranger', 'Business', 'Other'],
    default: 'Stranger'
  },

  // Status & Priority
  status: {
    type: String,
    enum: ['Pending', 'Contacted', 'Statement Recorded', 'Examined in Court', 'Unavailable', 'Hostile'],
    default: 'Pending'
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Critical'],
    default: 'Medium'
  },
  reliability: {
    type: String,
    enum: ['High', 'Medium', 'Low', 'Unverified'],
    default: 'Unverified'
  },

  // Contact & Availability
  alternativeContact: {
    type: String,
    trim: true
  },
  preferredContactMethod: {
    type: String,
    enum: ['Phone', 'Email', 'In Person', 'Registered Post'],
    default: 'Phone'
  },
  availability: {
    type: String,
    trim: true
  },

  // Evidence & Documentation
  evidenceProvided: [{
    type: {
      type: String,
      enum: ['Photo', 'Video', 'Document', 'Audio', 'Physical Evidence', 'Digital Evidence']
    },
    description: String,
    fileUrl: String,
    uploadDate: { type: Date, default: Date.now },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
  }],

  // Interview Details
  interviews: [{
    date: { type: Date, required: true },
    interviewer: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: 'User',
      required: true 
    },
    location: String,
    duration: Number, // in minutes
    summary: String,
    keyPoints: [String],
    followUpRequired: { type: Boolean, default: false },
    followUpDate: Date,
    nextAction: String
  }],

  // Court Appearance
  courtAppearances: [{
    date: Date,
    courtName: String,
    purpose: String,
    appeared: { type: Boolean, default: false },
    remarks: String,
    nextHearingDate: Date
  }],

  // Safety & Protection
  protectionRequired: {
    type: Boolean,
    default: false
  },
  protectionDetails: {
    type: String,
    trim: true
  },
  threatLevel: {
    type: String,
    enum: ['Low', 'Medium', 'High'],
    default: 'Low'
  },

  // Administrative
  addedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  policeStation: {
    type: String,
    required: true,
    index: true
  },
  district: {
    type: String,
    required: true,
    index: true
  },
  lastContacted: {
    type: Date,
    default: Date.now
  },
  nextFollowUp: Date,

  // Notes & Remarks
  notes: [{
    content: String,
    addedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    addedAt: { type: Date, default: Date.now },
    isConfidential: { type: Boolean, default: false }
  }],

  // Verification Details
  idProofType: {
    type: String,
    enum: ['Aadhar', 'Voter ID', 'Driving License', 'PAN', 'Passport', 'Other']
  },
  idProofNumber: String,
  idProofDocument: String, // File URL

  // Metadata
  isActive: {
    type: Boolean,
    default: true
  },
  tags: [String]
}, {
  timestamps: true
});

// Indexes for better query performance
witnessSchema.index({ caseNumber: 1, status: 1 });
witnessSchema.index({ firNumber: 1, status: 1 });
witnessSchema.index({ policeStation: 1, createdAt: -1 });
witnessSchema.index({ district: 1, createdAt: -1 });
witnessSchema.index({ addedBy: 1, createdAt: -1 });
witnessSchema.index({ status: 1, priority: -1 });
witnessSchema.index({ name: 'text', contact: 'text', address: 'text' });

// Virtual for witness display info
witnessSchema.virtual('displayInfo').get(function() {
  return `${this.name} (${this.contact}) - ${this.witnessType}`;
});

// Virtual for age group
witnessSchema.virtual('ageGroup').get(function() {
  if (!this.age) return 'Unknown';
  if (this.age < 18) return 'Minor';
  if (this.age < 30) return 'Young Adult';
  if (this.age < 60) return 'Adult';
  return 'Senior';
});

// Methods
witnessSchema.methods.addInterview = function(interviewData) {
  this.interviews.push(interviewData);
  this.lastContacted = new Date();
  return this.save();
};

witnessSchema.methods.addCourtAppearance = function(courtData) {
  this.courtAppearances.push(courtData);
  return this.save();
};

witnessSchema.methods.addNote = function(noteContent, userId, isConfidential = false) {
  this.notes.push({
    content: noteContent,
    addedBy: userId,
    isConfidential: isConfidential
  });
  return this.save();
};

witnessSchema.methods.updateStatus = function(newStatus) {
  this.status = newStatus;
  return this.save();
};

// Static methods
witnessSchema.statics.findByCaseNumber = function(caseNumber) {
  return this.find({ caseNumber, isActive: true })
    .populate('addedBy', 'name badgeNumber')
    .populate('statementRecordedBy', 'name badgeNumber')
    .sort({ createdAt: -1 });
};

witnessSchema.statics.findByFIRNumber = function(firNumber) {
  return this.find({ firNumber, isActive: true })
    .populate('addedBy', 'name badgeNumber')
    .sort({ priority: -1, createdAt: -1 });
};

witnessSchema.statics.findByPoliceStation = function(policeStation) {
  return this.find({ policeStation, isActive: true })
    .populate('addedBy', 'name badgeNumber')
    .sort({ createdAt: -1 });
};

witnessSchema.statics.findByStatus = function(status) {
  return this.find({ status, isActive: true })
    .populate('addedBy', 'name badgeNumber')
    .sort({ priority: -1, createdAt: -1 });
};

witnessSchema.statics.getWitnessStats = async function(policeStation = null) {
  const matchStage = policeStation ? { policeStation } : {};
  
  return await this.aggregate([
    { $match: { ...matchStage, isActive: true } },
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
};

// Pre-save middleware
witnessSchema.pre('save', function(next) {
  // Auto-update lastContacted if new interview is added
  if (this.isModified('interviews') && this.interviews.length > 0) {
    const latestInterview = this.interviews[this.interviews.length - 1];
    this.lastContacted = latestInterview.date;
  }
  
  // Set next follow-up date if required
  if (this.isModified('interviews')) {
    const interviewsWithFollowUp = this.interviews.filter(i => i.followUpRequired && i.followUpDate);
    if (interviewsWithFollowUp.length > 0) {
      const latestFollowUp = interviewsWithFollowUp.reduce((latest, current) => 
        current.followUpDate > latest ? current.followUpDate : latest, new Date(0)
      );
      this.nextFollowUp = latestFollowUp;
    }
  }
  
  next();
});

module.exports = mongoose.model('Witness', witnessSchema);