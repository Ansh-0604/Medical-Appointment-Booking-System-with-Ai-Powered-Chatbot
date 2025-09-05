const express = require('express');
const Appointment = require('../models/Appointment');
const User = require("../models/User");
const router = express.Router();

// 📌 1. Patients book an appointment manually
router.post('/book', async (req, res) => {
    const { patientId, doctorId, date, time } = req.body;

    // 🔴 Validate required fields
    if (!patientId || !doctorId || !date || !time) {
        return res.status(400).json({ error: "All fields are required" });
    }

    try {
        // 🔴 Check if an appointment already exists for the same doctor, date, and time
        const existingAppointment = await Appointment.findOne({ doctorId, date, time });
        if (existingAppointment) {
            return res.status(400).json({ error: "This time slot is already booked. Please choose another." });
        }

        // ✅ Create new appointment
        const newAppointment = new Appointment({
            patientId,
            doctorId,
            date,
            time,
            status: "pending",
        });

        await newAppointment.save();
        res.status(201).json({ message: "Appointment booked!", appointment: newAppointment });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to book appointment" });
    }
});
router.get('/doctor', async (req, res) => {
    try {
        const doctors = await User.find({ role: 'doctor' }); // Assuming doctors have a "role" field
        res.json(doctors);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch doctors" });
    }
});
// 📌 2. Doctors get appointments assigned to them
router.get('/doctor/:doctorId', async (req, res) => {
    try {
        const appointments = await Appointment.find({ doctorId: req.params.doctorId })
            .populate('patientId', 'name email'); // Fetch patient details
        res.json(appointments);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch appointments" });
    }
});

// 📌 3. Patients see their own appointments
router.get('/patient/:patientId', async (req, res) => {
    try {
        const appointments = await Appointment.find({ patientId: req.params.patientId })
            .populate('doctorId', 'name email'); // Fetch doctor details
        res.json(appointments);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to fetch appointments" });
    }
});

// 📌 4. Doctors approve or reject appointments
router.put('/update-status/:id', async (req, res) => {
    const { status } = req.body;

    // 🔴 Validate status values
    if (!["approved", "rejected", "pending"].includes(status)) {
        return res.status(400).json({ error: "Invalid status value" });
    }

    try {
        const appointment = await Appointment.findById(req.params.id);
        if (!appointment) {
            return res.status(404).json({ error: "Appointment not found" });
        }

        // ✅ Update status
        appointment.status = status;
        await appointment.save();
        res.json({ message: `Appointment ${status}`, appointment });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Failed to update status" });
    }
});

module.exports = router;
