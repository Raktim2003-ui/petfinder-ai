// const jwt = require('jsonwebtoken')
// const User = require('../Model/UserModel')

// const requireAuth = async (req, res, next) => {
//     const { authorization } = req.headers
//     if (!authorization){
//         return res.status(401).json({error: 'Authorization token missing'})
//     }

//     const token = authorization.split(' ')[1]
//     try{
//         const {_id} = jwt.verify(token, process.env.SECRET) 

//         req.user = await User.findOne({_id}).select('_id')
//         next()
//     }catch(error){
//         console.log(error)
//         res.status(401).json({error: 'Request is not authorized'})
//     }
// }

// module.exports = requireAuth

// with comments

const jwt = require('jsonwebtoken');
const User = require('../Model/UserModel');

// Ye middleware har protected route se pehle chalta hai (ek security guard ki tarah)
const requireAuth = async (req, res, next) => {
    // 1. Request ke headers se 'authorization' value nikalo (e.g., "Bearer eyJhbGci...")
    const { authorization } = req.headers;

    // 2. Agar header hai hi nahi, to user logged in nahi hai — yahin 401 error de kar rok do
    if (!authorization) {
        return res.status(401).json({ error: 'Authorization token missing' });
    }

    // 3. "Bearer <token>" ko space par tod kar index [1] se sirf asli token string nikalo
    const token = authorization.split(' ')[1];

    try {
        // 4. .env ke SECRET key se token check karo (fake ya expired hua to seedha catch mein jayega)
        // Agar valid hua, to token ke andar chhupi user ki _id bahar nikal lo
        const { _id } = jwt.verify(token, process.env.SECRET);

        // 5. Database mein check karo ki us _id ka user abhi bhi exist karta hai ya nahi
        // .select('_id') sirf _id lata hai (password/email jaise extra fields nahi)
        req.user = await User.findOne({ _id }).select('_id');

        // Optional safety check: agar token valid hai par user DB se delete ho chuka ho
        if (!req.user) {
            return res.status(401).json({ error: 'User not found' });
        }

        // 6. Sab sahi hai! Ab request ko aage controller tak jaane do
        next();
    } catch (error) {
        // Agar token galat, tempered, ya expire ho gaya ho
        console.log(error);
        res.status(401).json({ error: 'Request is not authorized' });
    }
};

module.exports = requireAuth;

//Flow ek line mein

//Request aayi → Header check → Token nikala → jwt.verify() se check → DB se user _id req.user par lagayi → next() se controller ko bhej di.