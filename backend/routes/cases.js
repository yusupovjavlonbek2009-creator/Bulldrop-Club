const express = require('express');
const Case = require('../models/Case');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

// Get all cases
router.get('/', async (req, res) => {
  try {
    const cases = await Case.find();
    res.json(cases);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get cases by category
router.get('/category/:category', async (req, res) => {
  try {
    const cases = await Case.find({ category: req.params.category });
    res.json(cases);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get single case
router.get('/:id', async (req, res) => {
  try {
    const caseItem = await Case.findById(req.params.id);
    if (!caseItem) {
      return res.status(404).json({ error: 'Case not found' });
    }
    res.json(caseItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create case (admin only)
router.post('/', authMiddleware, async (req, res) => {
  try {
    const { name, emoji, category, price, rarity, items, description } = req.body;

    const caseItem = new Case({
      name,
      emoji,
      category,
      price,
      rarity,
      items,
      description,
    });

    await caseItem.save();
    res.status(201).json(caseItem);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
