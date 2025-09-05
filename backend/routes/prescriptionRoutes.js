const express = require('express');
const Prescription = require('../models/Prescription');

const router = express.Router();

// ✅ Add Prescription (Doctor Side)
router.post('/add', async (req, res) => {
    const { patientId, doctorId, medication, dosage, instructions } = req.body;

    if (!patientId || !doctorId || !medication || !dosage || !instructions) {
        return res.status(400).json({ error: "All fields are required" });
    }

    try {
        const newPrescription = new Prescription({ patientId, doctorId, medication, dosage, instructions });
        await newPrescription.save();
        res.status(201).json({ message: "Prescription added successfully!", prescription: newPrescription });
    } catch (error) {
        res.status(500).json({ error: "Failed to add prescription" });
    }
});

// ✅ Get All Prescriptions (Admin / Debugging)
router.get('/', async (req, res) => {
    try {
        const prescriptions = await Prescription.find().populate("patientId doctorId", "name email");
        res.json(prescriptions);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch prescriptions" });
    }
});

// ✅ Get Prescriptions for a Specific Patient
router.get('/patient/:id', async (req, res) => {
    try {
        const prescriptions = await Prescription.find({ patientId: req.params.id }).populate("doctorId", "name email");
        res.json(prescriptions);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch prescriptions for patient" });
    }
});

module.exports = router;
