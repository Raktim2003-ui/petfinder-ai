const express = require('express');
const router = express.Router();
const { matchPets } = require('../Controller/AiController');

// POST /ai/match
router.post('/match', matchPets);

module.exports = router;