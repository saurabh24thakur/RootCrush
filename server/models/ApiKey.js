const mongoose = require('mongoose');
const crypto = require('crypto');

const apiKeySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  tenantId: {
    type: String,
    required: true
  },
  key: {
    type: String,
    unique: true,
    default: () => `rc_${crypto.randomBytes(32).toString('hex')}`
  },
  name: {
    type: String,
    required: true
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastUsedAt: {
    type: Date,
    default: null
  },
  totalRequests: {
    type: Number,
    default: 0
  }
}, { timestamps: true });

module.exports = mongoose.model('ApiKey', apiKeySchema);