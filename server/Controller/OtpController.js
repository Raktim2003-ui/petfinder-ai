// old

// const Otp = require('../Model/OtpModel');

// const genOtp = async (req, res) => {
//     const { name, email, password } = req.body;
//     try {
//         const userOtp = await Otp.genOtp(name, email, password);
//         res.status(200).json({ email: userOtp.email });
//     } catch (error) {
//         res.status(400).json({ error: error.message });
//     }
// }

// const verifyOtp = async (req, res) => {
//     const { email, otp } = req.body;

//     try {
//         const result = await Otp.verifyOtp(email, otp);
//         res.status(200).json(result);
//     } catch (error) {
//         res.status(400).json({ error: error.message });
//     }
// };

// const forgotOtp = async (req, res) => {
//     const {email} = req.body
//     try {
//         const userOtp = await Otp.forgotOtp(email);
//         res.status(200).json({ email: userOtp.email });
//     } catch (error) {
//         res.status(400).json({ error: error.message });
//     }
// }

// module.exports = {
//     genOtp,
//     verifyOtp,
//     forgotOtp
// }



// new
const Otp = require('../Model/OtpModel');
const User = require('../Model/UserModel');
const bcrypt = require('bcryptjs');
const validator = require('validator');
const crypto = require('crypto');
const nodemailer = require('nodemailer');

// Shared Helper: OTP check, generate, hash, save aur email send karne ke liye
const createAndSendOtp = async ({ name, email, subject, text }) => {
    // Step 1: Check karo ki is email ke liye pehle se koi OTP exist karta hai ya nahi
    const existingOtp = await Otp.findOne({ email });
    if (existingOtp) {
        if (existingOtp.expiresAt > Date.now()) {  //Date.now() — Predefined.Ye JavaScript ka built-in function hai.Iska kaam hai abhi ka exact time milliseconds me dena (1 January 1970 se ab tak ke milliseconds).Example: 1767092460000
            const remainingSec = Math.floor((existingOtp.expiresAt - Date.now()) / 1000); // millisecond to second convert thats why using 1000
            const mins = Math.floor(remainingSec / 60);
            const secs = remainingSec % 60;
            return {
                ok: false,
                status: 429, // Too Many Requests (spam rokne ke liye)
                error: `An OTP has already been sent. Please wait ${mins} minute(s) and ${secs} second(s) before requesting again.`,
            };
        }
        // Agar purana OTP expire ho chuka hai to use delete kar do
        await Otp.deleteOne({ email });
    }

    // Step 2: Secure 6-digit OTP banao aur bcrypt se hash karo
    const otp = crypto.randomInt(100000, 999999).toString();
    const hash = await bcrypt.hash(otp, 10);
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now
    //new Date() — Predefined.Ye bhi JavaScript ka built-in constructor hai.Ye ek proper Date object banata hai (jise MongoDB type: Date ke roop me save karta hai).
        // Agar aap iske andar milliseconds daal do, jaise new Date(Date.now() + 10 * 60 * 1000), to ye use readable date-time format me convert kar deta hai (e.g., 2026-12-30T11:11:00.000Z).

    // Step 3: Hashed OTP ko database mein save karo
    const userOtp = await Otp.create({ name, email, otpCode: hash, expiresAt });

    // Step 4: Gmail (nodemailer) se OTP email bhejo
    const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_APP_PASS,
        },
    });

    try {
        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject,
            text: text(otp),
        });
        return { ok: true, userOtp };
    } catch (error) {
        console.error('Error sending OTP email:', error);
        // Agar email fail ho jaye to DB se OTP delete kar do taaki user dobara try kar sake
        await Otp.deleteOne({ email });
        return { ok: false, status: 500, error: 'Failed to send OTP email' };
    }
};

// 1. Signup OTP generate aur send karne ka kaam
const genOtp = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // Basic validation
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'All fields must be filled' });
        }
        if (!validator.isEmail(email)) {
            return res.status(400).json({ error: 'Email not valid' });
        }
        if (!validator.isStrongPassword(password)) {
            return res.status(400).json({ error: 'Password not strong enough' });
        }

        // Check karo ki email pehle se registered to nahi hai
        const exists = await User.findOne({ email });
        if (exists) {
            return res.status(409).json({ error: 'Email already in use' });
        }

        const result = await createAndSendOtp({
            name,
            email,
            subject: 'PetFinds - Your OTP Code',
            text: (otp) =>
                `Dear ${name},\n\nYour OTP code is: ${otp}\n\nIt will expire in 10 minutes.`,
        });

        if (!result.ok) {
            return res.status(result.status).json({ error: result.error });
        }

        res.status(200).json({ email: result.userOtp.email,msg:"otp is sent to your email" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 2. User ke diye gaye OTP ko verify karne ka kaam(otp verify--> otp is valid or not)
const verifyOtp = async (req, res) => {
    const { email, otp } = req.body;

    try {
        if (!email || !otp) {
            return res.status(400).json({ error: 'All fields must be filled' });
        }

        const userOtp = await Otp.findOne({ email });
        if (!userOtp) {
            return res.status(404).json({ error: 'OTP not found for this email' });
        }

        // Check karo ki OTP expire ho gaya hai ya nahi
        if (userOtp.expiresAt < Date.now()) {
            await Otp.deleteOne({ email });
            return res.status(400).json({ error: 'OTP has expired' });
        }

        // Plain OTP ko DB ke hashed OTP se match karo
        const isMatch = await bcrypt.compare(otp, userOtp.otpCode);
        if (!isMatch) {
            return res.status(401).json({ error: 'Incorrect OTP' });
        }

        // Verify hone ke baad OTP delete kar do (one-time use)
        await Otp.deleteOne({ email });

        res.status(200).json({ success: true, message: 'OTP verified successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3. Forgot Password OTP generate aur send karne ka kaam
const forgotOtp = async (req, res) => {
    const { email } = req.body;

    try {
        if (!email) {
            return res.status(400).json({ error: 'Email is Required' });
        }
        if (!validator.isEmail(email)) {
            return res.status(400).json({ error: 'Email not valid' });
        }

        // Forgot password ke liye email DB mein exist karna chahiye
        const exists = await User.findOne({ email });
        if (!exists) {
            return res.status(404).json({ error: 'Email not found' });
        }

        const result = await createAndSendOtp({
            name: exists.name,
            email,
            subject: 'PetFinds - Reset Your Password',
            text: (otp) =>
                `Dear ${exists.name},\n\nYou requested to reset your password. Your OTP code is: ${otp}\n\nPlease use this code within 10 minutes to reset your password.\n\nIf you did not request this, please ignore this email.`,
        });

        if (!result.ok) {
            return res.status(result.status).json({ error: result.error });
        }

        res.status(200).json({ email: result.userOtp.email });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    genOtp,
    verifyOtp,
    forgotOtp,
};


// Status Codes Used
// 400: Empty fields, invalid email, weak password, ya expired OTP.
// 401: Incorrect OTP.
// 404: OTP ya email DB me nahi mila.
// 409: Email already in use (signup ke time).
// 429: OTP already sent (cooldown period active).
// 500: Email send fail ya unexpected server/DB erro