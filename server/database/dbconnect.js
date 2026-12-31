const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.mongooseURL);
        console.log('Connected to DB');
    } catch (err) {
        console.error('DB Connection Error:', err);
        process.exit(1); // DB fail hone par server ko aage start hone se rokega
    }
};

module.exports = connectDB;