const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    profileType: {
        type: String,
        enum: ['admin', 'user'],
        default: 'user'
    },
    profile: {
        dateOfBirth: Date,
        gender: {
            type: String,
            enum: ['male', 'female', 'other']
        },
        height: Number,
        weight: Number,
        religion: String,
        caste: String,
        education: String,
        occupation: String,
        income: String,
        maritalStatus: {
            type: String,
            enum: ['single', 'divorced', 'widowed']
        },
        location: {
            city: String,
            state: String,
            country: String
        },
        about: String,
        photos: [String],
        photos: {
            type: [String],
            default: []
        },
        preferences: {
            ageRange: {
                min: Number,
                max: Number
            },
            heightRange: {
                min: Number,
                max: Number
            },
            religion: String,
            caste: String,
            education: String,
            occupation: String,
            maritalStatus: [String],
            location: {
                city: String,
                state: String,
                country: String
            }
        }
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('User', userSchema);