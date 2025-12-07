const mongoose = require('mongoose');

const caseSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  emoji: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    enum: ['Samurai', 'Free Keys', 'Cinema Legends', 'Kings of the Road', 'Anime', 'Treasures'],
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  rarity: {
    type: String,
    enum: ['free', 'common', 'rare', 'epic', 'legendary'],
    default: 'common',
  },
  items: [
    {
      name: String,
      rarity: String,
      probability: Number,
      value: Number,
    },
  ],
  description: {
    type: String,
  },
  image: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Case', caseSchema);
