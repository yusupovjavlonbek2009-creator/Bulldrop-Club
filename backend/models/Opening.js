const mongoose = require('mongoose');

const openingSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  caseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Case',
    required: true,
  },
  itemWon: {
    name: String,
    rarity: String,
    value: Number,
  },
  costPerOpen: {
    type: Number,
    required: true,
  },
  profit: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['opened', 'pending'],
    default: 'opened',
  },
  openedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Opening', openingSchema);
