const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, 'Email is required!'],
        trim: true,
        unique: true, // This creates an index
        minlength: [5, "Email must have at least 5 characters!"],
        lowercase: true,
    },
    password: {
        type: String,
        required: [true, "Password must be provided!"],
        select: false, // Don't return password in queries by default
    },
    verified: {
        type: Boolean, // Fixed: use Boolean
        default: false,
    },
    verificationCodeValidation: {
        type: Number,
        select: false,
    },
    forgotPasswordCode: {
        type: String,
        select: false,
    },
    forgotPasswordCodeValidation: {
        type: Number,
        select: false,
    },
    verificationCode: {
        type: String,
        select: false
    },

}, {
    timestamps: true
});

module.exports = mongoose.model("User", userSchema);
