require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Case = require('./models/Case');

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Case.deleteMany({});

    // Create sample users
    const users = [
      {
        username: 'CryptoKing',
        email: 'cryptoking@bulldrop.club',
        password: await bcrypt.hash('password123', 10),
        bitcoinBalance: 5.234,
        totalEarnings: 12.456,
        rank: 1,
      },
      {
        username: 'LuckyPlayer',
        email: 'lucky@bulldrop.club',
        password: await bcrypt.hash('password123', 10),
        bitcoinBalance: 3.891,
        totalEarnings: 8.723,
        rank: 2,
      },
      {
        username: 'CaseCollector',
        email: 'collector@bulldrop.club',
        password: await bcrypt.hash('password123', 10),
        bitcoinBalance: 2.567,
        totalEarnings: 6.234,
        rank: 3,
      },
      {
        username: 'HighRoller',
        email: 'highroller@bulldrop.club',
        password: await bcrypt.hash('password123', 10),
        bitcoinBalance: 8.123,
        totalEarnings: 15.678,
        rank: 4,
      },
      {
        username: 'SamuraiMaster',
        email: 'samurai@bulldrop.club',
        password: await bcrypt.hash('password123', 10),
        bitcoinBalance: 1.456,
        totalEarnings: 4.891,
        rank: 5,
      },
    ];

    const createdUsers = await User.insertMany(users);
    console.log(`${createdUsers.length} users created`);

    // Create sample cases
    const cases = [
      {
        name: 'Samurai Spirit',
        emoji: '🗻',
        category: 'Samurai',
        price: 19,
        rarity: 'common',
        description: 'Ancient Samurai collection',
        items: [
          { name: 'Katana Blade', rarity: 'legendary', probability: 0.05, value: 450 },
          { name: 'Shogun Armor', rarity: 'epic', probability: 0.15, value: 120 },
          { name: 'Samurai Helm', rarity: 'rare', probability: 0.3, value: 45 },
          { name: 'Wooden Bokken', rarity: 'common', probability: 0.5, value: 8 },
        ],
      },
      {
        name: 'Lucky Keys',
        emoji: '🔑',
        category: 'Free Keys',
        price: 0,
        rarity: 'free',
        description: 'Completely free case',
        items: [
          { name: 'Key', rarity: 'common', probability: 1, value: 1 },
        ],
      },
      {
        name: 'Cinema Legends',
        emoji: '🎬',
        category: 'Cinema Legends',
        price: 25,
        rarity: 'rare',
        description: 'Movie-themed collectibles',
        items: [
          { name: 'Golden Oscar', rarity: 'legendary', probability: 0.02, value: 500 },
          { name: 'Director Chair', rarity: 'epic', probability: 0.1, value: 150 },
          { name: 'Film Reel', rarity: 'rare', probability: 0.25, value: 60 },
          { name: 'Movie Ticket', rarity: 'common', probability: 0.63, value: 10 },
        ],
      },
      {
        name: 'Lamborghini Luxury',
        emoji: '🏎️',
        category: 'Kings of the Road',
        price: 1000,
        rarity: 'legendary',
        description: 'Ultra-rare luxury vehicles',
        items: [
          { name: 'Lamborghini Revuelto', rarity: 'legendary', probability: 0.3, value: 3500 },
          { name: 'Ferrari SF90', rarity: 'epic', probability: 0.4, value: 2000 },
          { name: 'Porsche 911 Turbo', rarity: 'rare', probability: 0.3, value: 800 },
        ],
      },
      {
        name: 'Dragon Tales',
        emoji: '🐉',
        category: 'Anime',
        price: 15,
        rarity: 'common',
        description: 'Anime-inspired dragon collection',
        items: [
          { name: 'Dragon Egg', rarity: 'legendary', probability: 0.08, value: 200 },
          { name: 'Dragon Statue', rarity: 'epic', probability: 0.2, value: 80 },
          { name: 'Dragon Scale', rarity: 'rare', probability: 0.35, value: 35 },
          { name: 'Dragon Charm', rarity: 'common', probability: 0.37, value: 5 },
        ],
      },
      {
        name: 'Ancient Treasures',
        emoji: '💎',
        category: 'Treasures',
        price: 50,
        rarity: 'epic',
        description: 'Lost golden treasures',
        items: [
          { name: 'Golden Crown', rarity: 'legendary', probability: 0.05, value: 800 },
          { name: 'Ruby Gem', rarity: 'epic', probability: 0.2, value: 300 },
          { name: 'Silver Coin', rarity: 'rare', probability: 0.4, value: 100 },
          { name: 'Copper Compass', rarity: 'common', probability: 0.35, value: 15 },
        ],
      },
    ];

    const createdCases = await Case.insertMany(cases);
    console.log(`${createdCases.length} cases created`);

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
