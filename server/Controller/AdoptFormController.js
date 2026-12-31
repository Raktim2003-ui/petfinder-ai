
// const AdoptForm = require('../Model/AdoptFormModel')
// const express = require('express')

// const saveForm = async (req, res) => {
//     try {
//         const { email, livingSituation, phoneNo, previousExperience, familyComposition, petId } = req.body
//         const form = await AdoptForm.create({ email, livingSituation, phoneNo, previousExperience, familyComposition, petId })

//         res.status(200).json(form)
//     } catch (err) {
//         res.status(400).json({ message: err.message })
//     }
// }

// const getAdoptForms = async (req, res) => {
//     try {
//         const forms = await AdoptForm.find().sort({ createdAt: -1 });
//         res.status(200).json(forms)
//     } catch (err) {
//         res.status(400).json({ message: err.message })
//     }
// }

// const deleteForm = async (req, res) => {
//     try {
//         const { id } = req.params
//         const form = await AdoptForm.findByIdAndDelete(id)
//         if (!form) {
//             return res.status(404).json({ message: 'Form not found' })
//         }
//         res.status(200).json({ message: 'Form deleted successfully' })
//     } catch (err) {
//         res.status(400).json({ message: err.message })
//     }
// }

// const deleteAllRequests = async (req, res) => {
//     try {
//         const { id } = req.params;
//         const result = await AdoptForm.deleteMany({ petId: id });
//         if (result.deletedCount === 0) {
//             return res.status(404).json({ error: 'Forms not found' });
//         }
//         res.status(200).json({ message: 'Forms deleted successfully' });
//     } catch (error) {
//         res.status(400).json({ message: error.message });
//     }
// };

// module.exports = {
//     saveForm,
//     getAdoptForms,
//     deleteForm,
//     deleteAllRequests
// }


// Note:-- only ye 2 changes hai new waale code mein
// const express = require('express') — import kiya gaya hai par kahin use nahi ho raha, ise hata sakte hain.
// Response key difference: deleteAllRequests mein 404 par { error: 'Forms not found' } bheja ja raha hai, jabki baaki jagah { message: '...' } hai.
//  Frontend break na ho isliye maine response keys same rakhe hain.


// new
const AdoptForm = require('../Model/AdoptFormModel');
// Unused 'express' import hata diya hai

// 1. Naya adoption form save karne ka kaam
const saveForm = async (req, res) => {
    try {
        const {
            email,
            livingSituation,
            phoneNo,
            previousExperience,
            familyComposition,
            petId,
        } = req.body;

        // Database mein naya adoption form create karke save karo
        const form = await AdoptForm.create({
            email,
            livingSituation,
            phoneNo,
            previousExperience,
            familyComposition,
            petId,
        });

        res.status(200).json(form);
    } catch (err) {
        // Agar koi required field missing ho ya DB error aaye
        res.status(400).json({ message: err.message });
    }
};

// 2. Saare adoption forms lane ka kaam (Admin dashboard ke liye)
const getAdoptForms = async (req, res) => {
    try {
        // Latest forms sabse upar dikhane ke liye createdAt: -1 (descending)
        const forms = await AdoptForm.find().sort({ createdAt: -1 });
        res.status(200).json(forms);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// 3. Ek single adoption form delete karne ka kaam
const deleteForm = async (req, res) => {
    try {
        const { id } = req.params;

        // Form ke khud ke MongoDB _id se dhundh kar delete karo
        const form = await AdoptForm.findByIdAndDelete(id);
        if (!form) {
            return res.status(404).json({ message: 'Form not found' });
        }

        res.status(200).json({ message: 'Form deleted successfully' });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

// 4. Kisi ek pet ke saare adoption requests ek saath delete karne ka kaam
const deleteAllRequests = async (req, res) => {
    try {
        const { id } = req.params; // Yahan 'id' us pet ki petId hai

        // Us petId se match hone wale saare forms delete karo
        const result = await AdoptForm.deleteMany({ petId: id });

        // deletedCount batata hai ki kitne documents delete hue
        if (result.deletedCount === 0) {
            return res.status(404).json({ error: 'Forms not found' });
        }

        res.status(200).json({ message: 'Forms deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

module.exports = {
    saveForm,
    getAdoptForms,
    deleteForm,
    deleteAllRequests,
};