const express = require('express');
const router = express.Router();
const { matchPets,chatWithAI  } = require('../Controller/AiController');

// POST /ai/match
// Frontend user ki preferences req.body mein bhejta hai aur AI controller top 3 matches return karta hai
router.post('/match', matchPets);
router.post('/chat', chatWithAI);

module.exports = router;