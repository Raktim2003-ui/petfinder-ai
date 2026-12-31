const { genOtp, verifyOtp, forgotOtp } = require('../Controller/OtpController');
const express = require('express');
const router = express.Router();

// Public OTP routes (yahan requireAuth nahi chahiye kyunki user is waqt logged in nahi hota)
router.post('/genotp', genOtp); // Signup ke liye naya 6-digit OTP generate & email send
router.post('/verifyotp', verifyOtp);  // User ke daale hue OTP ko verify karna
router.post('/forgototp', forgotOtp); // Forgot password ke liye reset OTP bhejna

module.exports = router;
