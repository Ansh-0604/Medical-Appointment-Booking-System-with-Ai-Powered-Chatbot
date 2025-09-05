const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    specialization: String,
    availability: [{ day: String, slots: [String] }],
});

module.exports = mongoose.model('Doctor', doctorSchema);
