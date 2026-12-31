const express = require('express');
const User = require('../Model/UserModel'); 
const Pet = require('../Model/PetModel')

const userRegistration = async (req, res) => {
    try {
        const users = await User.aggregate([
            {
                $group: {
                    _id: null,
                    count: { $sum: 1 }
                }
            }
        ]);

        // Since aggregation returns an array, we need to return the count properly
        const totalUsers = users.length > 0 ? users[0].count : 0;  
        res.json({ count: totalUsers });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const petTypes = async (req, res) => {
    try {
        const pets = await Pet.aggregate([
            {
                $group: {
                    _id: "$type",
                    count: { $sum: 1 }
                }
            }
        ]);

        res.json(pets);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

module.exports = {
    userRegistration,
    petTypes
}


// new

// const User = require('../Model/UserModel');
// const Pet = require('../Model/PetModel');
// // Unused 'express' import hata diya hai

// // 1. Total registered users ka count nikalne ka kaam
// const userRegistration = async (req, res) => {
//     try {
//         // Method 1: Aggregation se count (aapka original tarika)
//         const users = await User.aggregate([
//             {
//                 $group: {
//                     _id: null,          // null = sabhi users ko ek hi group mein rakho
//                     count: { $sum: 1 }, // Har user ke liye count mein 1 add karo
//                 },
//             },
//         ]);

//         // Aggregate hamesha array return karta hai (e.g. [{ _id: null, count: 12 }])
//         // Agar DB khali hai to empty array [] aayega, isliye 0 fallback zaroori hai
//         const totalUsers = users.length > 0 ? users[0].count : 0;

//         // Method 2 (Shorter alternative):
//         // const totalUsers = await User.countDocuments();

//         res.status(200).json({ count: totalUsers });
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// // 2. Har pet type (Dog, Cat, etc.) ke kitne pets hain, wo count nikalne ka kaam
// const petTypes = async (req, res) => {
//     try {
//         const pets = await Pet.aggregate([
//             {
//                 $group: {
//                     _id: '$type',       // Same 'type' wale pets ko ek group mein rakho
//                     count: { $sum: 1 }, // Har group mein total pets count karo
//                 },
//             },
//         ]);

//         // Result format: [ { _id: 'Dog', count: 5 }, { _id: 'Cat', count: 3 } ]
//         res.status(200).json(pets);
//     } catch (err) {
//         res.status(500).json({ message: err.message });
//     }
// };

// module.exports = {
//     userRegistration,
//     petTypes,
// };