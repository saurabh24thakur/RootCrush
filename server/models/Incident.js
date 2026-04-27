const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema({

  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  tenantId: {
    type: String,
    required: true,
    index: true
  },
  
  //user query
  title: {
    type: String,
    trim: true,
    maxlength: 200
  },
  errorText: {
    type: String,
    required: function() {
      return !this.filePath; 
    }
  },
  errorType: {
    type: String,
    enum: ['log', 'stack_trace', 'alert', 'metrics', 'other'],
    required: true
  },
  filePath: {
    type: String,
    default: null
  },
  
  // Status
  status: {
    type: String,
    enum: ['draft', 'analyzing', 'analyzed', 'resolved'],
    default: 'draft',
    index: true
  },
  
  // Response done by model
  analysis: {
    rootCauses: [{
      cause: String,
      confidence: Number, 
      reasoning: String
    }],
    suggestedFixes: [{
      steps: [String],
      codeSnippet: String,
      rollbackSteps: [String]
    }],
    confidenceScore: Number, 
    similarIncidentIds: [String], 
    analyzedAt: Date,
    rawResponse: String 
  },
  
  
  resolvedFix: {
    type: mongoose.Schema.Types.Mixed,  
    default: null
  },
  resolvedAt: {
    type: Date,
    default: null
  },
  resolvedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  
  
  isDeleted: {
    type: Boolean,
    default: false,
    index: true
  }
}, {
  timestamps: true 
});


incidentSchema.index({ tenantId: 1, status: 1 });
incidentSchema.index({ tenantId: 1, isDeleted: 1 });
incidentSchema.index({ tenantId: 1, errorType: 1 });


incidentSchema.index({ errorText: 'text' });

const Incident = mongoose.model('Incident', incidentSchema);
module.exports = Incident;