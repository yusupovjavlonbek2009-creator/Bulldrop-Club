const express = require('express');
const Opening = require('../models/Opening');
const User = require('../models/User');
const Case = require('../models/Case');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Open a case
router.post('/open', authMiddleware, async (req, res) => {
  try {
    const { caseId } = req.body;

    const caseItem = await Case.findById(caseId);
    if (!caseItem) {
      return res.status(404).json({ error: 'Case not found' });
    }

    const user = await User.findById(req.userId);
    if (user.bitcoinBalance < caseItem.price) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    // Random item selection (weighted by probability)
    const itemWon = caseItem.items[Math.floor(Math.random() * caseItem.items.length)];
    const profit = itemWon.value - caseItem.price;

    // Deduct case cost and add item value
    user.bitcoinBalance = user.bitcoinBalance - caseItem.price + itemWon.value;
    user.totalEarnings += profit;
    await user.save();

    // Create opening record
    const opening = new Opening({
      userId: req.userId,
      caseId,
      itemWon,
      costPerOpen: caseItem.price,
      profit,
    });

    await opening.save();

    res.json({
      message: 'Case opened successfully',
      itemWon,
      profit,
      newBalance: user.bitcoinBalance,
      totalEarnings: user.totalEarnings,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get user's opening history
router.get('/history', authMiddleware, async (req, res) => {
  try {
    const openings = await Opening.find({ userId: req.userId })
      .populate('caseId')
      .sort({ openedAt: -1 })
      .limit(50);

    res.json(openings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get leaderboard
router.get('/leaderboard', async (req, res) => {
  try {
    const leaderboard = await User.find()
      .sort({ totalEarnings: -1 })
      .select('username totalEarnings bitcoinBalance avatar')
      .limit(10);

    const withRank = leaderboard.map((user, index) => ({
      ...user.toObject(),
      rank: index + 1,
    }));

    res.json(withRank);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
