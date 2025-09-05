const mongoose = require('mongoose');

const prescriptionSchema = new mongoose.Schema({
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    medication: String,
    dosage: String,
    instructions: String,
    date: { type: Date, default: Date.now },
});

module.exports = mongoose.model('Prescription', prescriptionSchema);
