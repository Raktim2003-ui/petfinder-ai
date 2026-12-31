// old--> ye bhi best hai but usme small changee kiye hai status codes mein 
// const Pet = require('../Model/PetModel');
// const fs = require('fs');
// const path = require('path');
// const nodemailer = require('nodemailer');

// const postPetRequest = async (req, res) => {
//   try {
//     const { name, age, area, justification, email, phone, type } = req.body;
//     const { filename } = req.file;

//     const pet = await Pet.create({
//       name,
//       age,
//       area,
//       justification,
//       email,
//       phone,
//       type,
//       filename,
//       status: 'Pending'
//     });

//     const transporter = nodemailer.createTransport({
//       service: 'gmail',
//       auth: {
//           user: process.env.EMAIL_USER,
//           pass: process.env.EMAIL_APP_PASS
//       }
//   });
  
//   const mailOptions = {
//       from: process.env.EMAIL_USER,
//       to: email,
//       subject: 'Pet Submission Received - PawFinds',
//       text: `Dear ${name},\n\nThank you for submitting your pet to PawFinds for adoption.\n\nWe have received your request, and our admin team is currently reviewing it. Once approved, your pet will be listed on our platform, making it available for adoption by our community of pet lovers.\n\nWe appreciate your patience and will notify you once your pet's listing is live.\n\nIf you have any questions or need assistance, feel free to contact us.\n\nBest regards,\nThe PawFinds Team`
//   };
  
//   try {
    
//       await transporter.sendMail(mailOptions);
//   } catch (error) {
    
//       console.error('Error sending submission email:', error);
//   }
  
//     res.status(200).json(pet);
//   } catch (error) {
//     res.status(500).json({ error: error.message });
//   }
// };

// const approveRequest = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const { name, email, phone, status } = req.body;
//     const pet = await Pet.findByIdAndUpdate(id, { email, phone, status }, { new: true });

//     if (!pet) {
//       return res.status(404).json({ error: 'Pet not found' });
//     }

//     const transporter = nodemailer.createTransport({
//       service: 'gmail',
//       auth: {
//           user: process.env.EMAIL_USER,
//           pass: process.env.EMAIL_APP_PASS
//       }
//   });
  
//   const mailOptions = {
//       from: process.env.EMAIL_USER,
//       to: pet.email,
//       subject: 'Your Pet is Now Live on PawFinds!',
//       text: `Dear ${pet.name} Owner,\n\nGreat news! Your pet has been approved and is now live on the PawFinds platform.\n\nPet lovers in our community can now view and adopt your pet. Thank you for contributing to our community and helping pets find new homes.\n\nYou can view your pet's listing on our website by logging into your account.\n\nIf you have any questions or need further assistance, feel free to contact us.\n\nBest regards,\nThe PawFinds Team`
//   };
  
//   try {
//       await transporter.sendMail(mailOptions);
//   } catch (error) {
//       console.error('Error sending approval email:', error);
//   }
  

//     res.status(200).json(pet);
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// const allPets = async (reqStatus, req, res) => {
//   try {
//     const data = await Pet.find({ status: reqStatus }).sort({ updatedAt: -1 });
//     if (data.length > 0) {
//       res.status(200).json(data);
//     } else {
//       res.status(200).json({ error: 'No data found' });
//     }
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// const deletePost = async (req, res) => {
//   try {
//     const id = req.params.id;
//     const pet = await Pet.findByIdAndDelete(id);
//     if (!pet) {
//       return res.status(404).json({ error: 'Pet not found' });
//     }
//     const filePath = path.join(__dirname, '../images', pet.filename);

//     if (fs.existsSync(filePath)) {
//       fs.unlinkSync(filePath);
//     }

//     const transporter = nodemailer.createTransport({
//       service: 'gmail',
//       auth: {
//           user: process.env.EMAIL_USER,
//           pass: process.env.EMAIL_APP_PASS
//       }
//   });
  
//   const mailOptions = {
//       from: process.env.EMAIL_USER,
//       to: pet.email,
//       subject: 'Pet Submission Removed - PawFinds',
//       text: `Dear ${pet.name},\n\nWe wanted to inform you that your pet submission has been removed from the PawFinds platform by our admin team.\n\nIf you have any questions or would like to understand more about this decision, please feel free to reach out to us.\n\nWe appreciate your understanding.\n\nBest regards,\nThe PawFinds Team`
//   };
  
//   try {
//       await transporter.sendMail(mailOptions);
//   } catch (error) {
//       console.error('Error sending removal email:', error);
//   }
  

//     res.status(200).json({ message: 'Pet deleted successfully' });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// module.exports = {
//   postPetRequest,
//   approveRequest,
//   deletePost,
//   allPets
// };


// new

const Pet = require('../Model/PetModel');
const fs = require('fs');
const path = require('path');
const nodemailer = require('nodemailer');

// Shared Helper: Email bhejne ke liye ek hi common function (3 baar repeat hone se bachata hai)
const sendEmail = async (to, subject, text, label = 'email') => {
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
            to,
            subject,
            text,
        });
    } catch (error) {
        // Agar email fail ho jaye to sirf console mein log karo, main API request fail mat karo
        console.error(`Error sending ${label}:`, error);
    }
};

// 1. Naya pet adoption ke liye submit karne ka kaam
const postPetRequest = async (req, res) => {
    try {
        const { name, age, area, justification, email, phone, type } = req.body;

        // Safety check: agar bina image upload kiye request aa jaye to 500 error se bachao
        if (!req.file) {
            return res.status(400).json({ error: 'Pet image is required' });
        }
        const { filename } = req.file;

        // Database mein naya pet save karo (initial status 'Pending')
        const pet = await Pet.create({
            name,
            age,
            area,
            justification,
            email,
            phone,
            type,
            filename,
            status: 'Pending',
        });

        // Owner ko submission confirmation email bhejo
        await sendEmail(
            email,
            'Pet Submission Received - PawFinds',
            `Dear ${name},\n\nThank you for submitting your pet to PawFinds for adoption.\n\nWe have received your request, and our admin team is currently reviewing it. Once approved, your pet will be listed on our platform, making it available for adoption by our community of pet lovers.\n\nWe appreciate your patience and will notify you once your pet's listing is live.\n\nIf you have any questions or need assistance, feel free to contact us.\n\nBest regards,\nThe PawFinds Team`,
            'submission email'
        );

        res.status(200).json(pet);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 2. Admin dwara pet request approve/update karne ka kaam
const approveRequest = async (req, res) => {
    try {
        const id = req.params.id;
        // Unused 'name' hata diya hai kyunki email mein pet.name use ho raha hai
        const { email, phone, status } = req.body;

        // ID ke basis par pet dhundh kar update karo ({ new: true } updated document return karta hai)
        const pet = await Pet.findByIdAndUpdate(
            id,
            { email, phone, status },
            { new: true }
        );

        if (!pet) {
            return res.status(404).json({ error: 'Pet not found' });
        }

        // Owner ko approval notification email bhejo
        await sendEmail(
            pet.email,
            'Your Pet is Now Live on PawFinds!',
            `Dear ${pet.name} Owner,\n\nGreat news! Your pet has been approved and is now live on the PawFinds platform.\n\nPet lovers in our community can now view and adopt your pet. Thank you for contributing to our community and helping pets find new homes.\n\nYou can view your pet's listing on our website by logging into your account.\n\nIf you have any questions or need further assistance, feel free to contact us.\n\nBest regards,\nThe PawFinds Team`,
            'approval email'
        );

        res.status(200).json(pet);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 3. Status ke hisaab se saare pets lane ka kaam (Pending / Approved / Adopted)
const allPets = async (reqStatus, req, res) => {
    try {
        // Latest updated pets pehle dikhane ke liye updatedAt: -1 (descending)
        const data = await Pet.find({ status: reqStatus }).sort({ updatedAt: -1 });

        if (data.length > 0) {
            res.status(200).json(data);
        } else {
            res.status(200).json({ error: 'No data found' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// 4. Pet post aur uski image dono delete karne ka kaam
const deletePost = async (req, res) => {
    try {
        const id = req.params.id;
        const pet = await Pet.findByIdAndDelete(id);

        if (!pet) {
            return res.status(404).json({ error: 'Pet not found' });
        }

        // Server ke 'images' folder se pet ki photo file delete karo (agar exist karti ho)
        const filePath = path.join(__dirname, '../images', pet.filename);
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        // Owner ko removal notification email bhejo
        await sendEmail(
            pet.email,
            'Pet Submission Removed - PawFinds',
            `Dear ${pet.name},\n\nWe wanted to inform you that your pet submission has been removed from the PawFinds platform by our admin team.\n\nIf you have any questions or would like to understand more about this decision, please feel free to reach out to us.\n\nWe appreciate your understanding.\n\nBest regards,\nThe PawFinds Team`,
            'removal email'
        );

        res.status(200).json({ message: 'Pet deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = {
    postPetRequest,
    approveRequest,
    deletePost,
    allPets,
};

// old se new mein krne prr ye ye changes kiye hai

// PetController.js bhi kaam bilkul sahi kar raha hai, lekin maine isme 3 chhoti cheezein notice ki hain jinhe improve karne se code kaafi saaf aur safe ho jayega (working bina badle):

// Repeated nodemailer code (3 baar copy-paste):
// postPetRequest, approveRequest, aur deletePost teeno me bilkul same nodemailer.createTransport(...) aur try/catch email code repeat ho raha hai. Ise hum upar ek single helper function sendEmail(to, subject, text) me nikal sakte hain.
// Missing req.file check (postPetRequest me):
// const { filename } = req.file; — agar kabhi koi request bina image upload kiye aaye, to req.file undefined hoga aur server seedha 500 error dega. Isse bachne ke liye ek simple check add kar sakte hain (if (!req.file) return res.status(400).json({ error: 'Pet image is required' });).
// Unused variable (approveRequest me):
// const { name, email, phone, status } = req.body; me name nikala gaya hai par kahin use nahi ho raha. Ise hata sakte hain.

// (Note: allPets ka res.status(200).json({ error: 'No data found' }) aur saare email messages / status codes main bilkul same rakhunga taaki aapka frontend kahin break na ho.)