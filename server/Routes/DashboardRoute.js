const express = require('express');
const router = express.Router();
const {userRegistration, petTypes} = require('../Controller/Dashboard')

// Dashboard analytics routes
router.get('/user-registrations', userRegistration)  // Total registered users ka count lane ke liye
router.get('/pet-types', petTypes)   // Har pet type (Dog, Cat, etc.) ka count lane ke liye

module.exports = router