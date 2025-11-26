const mongoose = require('mongoose');

const treatmentSchema = new mongoose.Schema({
    date: {
        type: Date,
        default: Date.now
    },
    medicine: {
        type: String
    },
    description: {
        type: String
    },
    vetName: {
        type: String
    },
    status: {
        type: String,
        enum: ['Completed', 'Scheduled'],
        default: 'Completed'
    },
    notificationSent: {
        type: Boolean,
        default: false
    }
});

const cowSchema = new mongoose.Schema({
    tagId: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    shelterId: {
        type: String,
        required: true,
        index: true
    },
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    },
    breed: {
        type: String,
        required: true
    },
    imageUrl: {
        type: String // Base64 string or URL
    },
    healthStatus: {
        type: String,
        enum: ['Healthy', 'Sick', 'Under Treatment', 'Recovered'],
        default: 'Healthy'
    },
    remarks: {
        type: String,
        default: ''
    },
    treatments: [treatmentSchema]
}, { timestamps: true });

module.exports = mongoose.model('Cow', cowSchema);
