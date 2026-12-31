// old

// const User = require('../Model/UserModel');
// const jwt = require('jsonwebtoken');
// const validator = require('validator')
// const bcrypt = require('bcryptjs')

// const createToken = (_id) => {
//     return jwt.sign({ _id }, process.env.SECRET, { expiresIn: '5d' });
// };

// const loginUser = async (req, res) => {
//     const { email, password } = req.body;
//     try {
//         const user = await User.login(email, password);
//         const userName = user.name;
//         const token = createToken(user._id);
//         res.status(200).json({ userName, email, token });
//     } catch (error) {
//         res.status(400).json({ error: error.message });
//     }
// };

// const signupUser = async (req, res) => {
//     const { name, email, password } = req.body;
//     try {
//         const user = await User.signup(name, email, password);
//         const userName = user.name;
//         const token = createToken(user._id);
//         res.status(200).json({ userName, email, token });
//     } catch (error) {
//         res.status(400).json({ error: error.message });
//     }
// };

// const updateUser = async (req, res) => {
//     const { name, email, newEmail } = req.body;

//     try {
//         if (!name || !email || !newEmail) {
//             throw Error('All fields must be filled')
//         }

//         const user = await User.findOne({ email });

//         if (!user) {
//             throw Error('User not found');
//         }

//         if (user.name === name && user.email === newEmail) {
//             throw Error('No changes detected');
//         }

//         if (!validator.isEmail(newEmail)) {
//             throw Error('New email is not valid');
//         }

//         if (user.email !== newEmail) {
//             const exists = await User.findOne({ email: newEmail });
//             if (exists) {
//                 throw Error('Email already in use');
//             }
//         }

//         user.name = name;
//         user.email = newEmail;

//         const updatedUser = await user.save();

//         res.status(200).json({ updatedUser });
//     } catch (error) {
//         res.status(400).json({ error: error.message });
//     }
// };

// const updatePassword = async (req, res) => {
//     const { email, newPassword, newConfirmPassword } = req.body
//     try {
//         if (!email || !newPassword || !newConfirmPassword) {
//             throw Error('All fields must be filled')
//         }
//         if (!validator.isStrongPassword(newPassword)) {
//             throw Error('Password not strong enough')
//         }
//         if (!(newPassword === newConfirmPassword)) {
//             throw Error('Both Passwords do not match')
//         }
//         const exists = await User.findOne({ email })
//         if (!exists) {
//             throw Error('Email not found')
//         }
//         const match = await bcrypt.compare(newPassword, exists.password);
//         if (match) {
//             throw Error("You can't reuse your old password");
//         }
//         const salt = await bcrypt.genSalt(10)
//         const hassed = await bcrypt.hash(newPassword, salt)
//         exists.password = hassed
//         const updatedUser = await exists.save()
//         res.status(200).json({ success: true, email: updatedUser.email })
//     } catch (error) {
//         res.status(400).json({ error: error.message })
//     }
// }

// module.exports = { loginUser, signupUser, updateUser, updatePassword };


// new

const User = require('../Model/UserModel');
const jwt = require('jsonwebtoken');
const validator = require('validator');
const bcrypt = require('bcryptjs');
const nodemailer = require('nodemailer');

// Helper 1: User ke liye ek digital ID card (JWT Token) banata hai jo 5 din valid rehta hai
const createToken = (_id) => {
    return jwt.sign({ _id }, process.env.SECRET, { expiresIn: '5d' });
};

// Helper 2: Naye user ko welcome email bhejta hai
const sendWelcomeEmail = async (name, email) => {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_APP_PASS,
            },
        });

        await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Welcome to PawFinds!',
            text: `Dear ${name},\n\nWelcome to PawFinds!\n\nThank you for signing up. You can now explore our platform to give a pet to a center or adopt a pet from our center. We are thrilled to have you join our community of pet lovers.\n\nIf you have any questions or need assistance, feel free to contact us.\n\nBest regards,\nThe PawFinds Team`,
        });
    } catch (error) {
        // Agar email fail ho jaye to sirf console mein dikhao, signup mat roko
        console.error('Error sending welcome email:', error);
    }
};

// 1. Login karne ka kaam
const loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Step 1: Check karo ki dono box bhare hain ya nahi
        if (!email || !password) {
            // throw Error('All fields must be filled');
            // OR
            return res.status(400).json({ error: 'All fields must be filled' });
        }
        // Step 2: Check karo email asli format mein hai ya nahi
        if (!validator.isEmail(email)) {
            // throw Error('Email not valid');
            // OR
            return res.status(400).json({ error: 'Email not valid' });
        }

        // Step 3: Database mein is email wale user ko dhundho
        const user = await User.findOne({ email });
        if (!user) {
            // throw Error('User not Found');
            // OR
            return res.status(404).json({ error: 'User not Found' });
        }

        // Step 4: Diye gaye password ko database ke hashed password se match karo
        const match = await bcrypt.compare(password, user.password);
        if (!match) {
            // throw Error('Incorrect Password');
            // OR
            return res.status(401).json({ error: 'Incorrect Password' });
        }

        // Step 5: Sab sahi hai to token banao aur frontend ko bhej do
        const token = createToken(user._id);
        res.status(200).json({ msg:"login successfull",userName: user.name, email, token });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 2. Naya account (Signup) banane ka kaam
const signupUser = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // Step 1: Basic checking (khali field, valid email, strong password)
        if (!name || !email || !password) {
            // throw Error('All fields must be filled');
            // OR
            return res.status(400).json({ error: 'All fields must be filled' });
        }
        if (!validator.isEmail(email)) {
            // throw Error('Email not valid');
            // OR
            return res.status(400).json({ error: 'Email not valid' });
        }
        if (!validator.isStrongPassword(password)) {
            // throw Error('Password not strong enough');
            // OR
            return res.status(400).json({ error: 'Password not strong enough' });
        }

        // Step 2: Check karo ki ye email pehle se kisi ne use to nahi kiya
        const exists = await User.findOne({ email });
        if (exists) {
            // throw Error('Email Already in Use');
            // OR
            return res.status(409).json({ error: 'Email Already in Use' });
        }

        // Step 3: Password ko lock (hash) karo taaki koi padh na sake
        const hash = await bcrypt.hash(password, 10);

        // Step 4: Naya user database mein save karo
        const user = await User.create({ name, email, password: hash });

        // Step 5: Welcome email bhejo
        await sendWelcomeEmail(name, email);

        // Step 6: Token bana kar frontend ko bhej do
        const token = createToken(user._id);
        res.status(200).json({ userName: user.name, email, token });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3. User ka naam ya email update karne ka kaam
const updateUser = async (req, res) => {
    const { name, email, newEmail } = req.body;

    try {
        // Step 1: Check karo teeno fields aaye hain ya nahi
        if (!name || !email || !newEmail) {
            // throw Error('All fields must be filled');
            // OR
            return res.status(400).json({ error: 'All fields must be filled' });
        }

        // Step 2: Purane email se user ko dhundho
        const user = await User.findOne({ email });
        if (!user) {
            // throw Error('User not found');
            // OR
            return res.status(404).json({ error: 'User not found' });
        }

        // Step 3: Agar naam aur email dono same hain, to kuch badla hi nahi
        if (user.name === name && user.email === newEmail) {
            // throw Error('No changes detected');
            // OR
            return res.status(400).json({ error: 'No changes detected' });
        }

        // Step 4: Check karo naya email sahi format mein hai ya nahi
        if (!validator.isEmail(newEmail)) {
            // throw Error('New email is not valid');
            // OR
            return res.status(400).json({ error: 'New email is not valid' });
        }

        // Step 5: Agar email badla hai, to check karo naya email kisi aur ka to nahi
        if (user.email !== newEmail) {
            const exists = await User.findOne({ email: newEmail });
            if (exists) {
                // throw Error('Email already in use');
                // OR
                return res.status(409).json({ error: 'Email already in use' });
            }
        }

        // Step 6: Naya naam aur email save kar do
        user.name = name;
        user.email = newEmail;
        const updatedUser = await user.save();

        res.status(200).json({
            updatedUser: {
                name: updatedUser.name,
                email: updatedUser.email,
            },
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 4. Password badalne (Update Password) ka kaam
const updatePassword = async (req, res) => {
    const { email, newPassword, newConfirmPassword } = req.body;

    try {
        // Step 1: Check karo saare boxes bhare hain ya nahi
        if (!email || !newPassword || !newConfirmPassword) {
            // throw Error('All fields must be filled');
            // OR
            return res.status(400).json({ error: 'All fields must be filled' });
        }
        // Step 2: Check karo naya password strong hai ya nahi
        if (!validator.isStrongPassword(newPassword)) {
            // throw Error('Password not strong enough');
            // OR
            return res.status(400).json({ error: 'Password not strong enough' });
        }
        // Step 3: Check karo dono password same likhe hain ya nahi
        if (newPassword !== newConfirmPassword) {
            // throw Error('Both Passwords do not match');
            // OR
            return res.status(400).json({ error: 'Both Passwords do not match' });
        }

        // Step 4: Email se user ko dhundho
        const exists = await User.findOne({ email });
        if (!exists) {
            // throw Error('Email not found');
            // OR
            return res.status(404).json({ error: 'Email not found' });
        }

        // Step 5: Purana password dobara use karne se roko
        const match = await bcrypt.compare(newPassword, exists.password);
        if (match) {
            // throw Error("You can't reuse your old password");
            // OR
            return res.status(400).json({ error: "You can't reuse your old password" });
        }

        // Step 6: Naye password ko hash karke save kar do
        exists.password = await bcrypt.hash(newPassword, 10);
        const updatedUser = await exists.save();

        res.status(200).json({ success: true, email: updatedUser.email });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = { loginUser, signupUser, updateUser, updatePassword };



//Status Codes Quick Cheat Sheet
// 400 (Bad Request): Empty fields, invalid email, weak password, passwords don't match, no changes, ya purana password reuse.
// 401 (Unauthorized): Incorrect password.
// 404 (Not Found): User ya email database me nahi mila.
// 409 (Conflict): Email pehle se kisi aur account me use ho raha hai.
// 500 (Internal Server Error): Unexpected DB ya server error (catch block).