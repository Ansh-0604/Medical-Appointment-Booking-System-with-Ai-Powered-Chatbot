const express = require('express');
require('./config/db'); 
const session = require('express-session');
const cors = require('cors');
const MongoStore = require('connect-mongo');
const chatbotRoutes = require('./routes/chatbotRoutes');

const User = require('./models/User'); 
const authRoutes = require('./routes/authRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');
const prescriptionRoutes = require('./routes/prescriptionRoutes');



const app = express();
app.use(cors({
    origin: "http://localhost:5173", 
    credentials: true, 
}));

app.use(express.json());
app.use(session({ 
    secret: 'secretKey', 
    resave: false, 
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: 'mongodb://localhost:27017/medicalDB', // Replace with actual DB
        collectionName: "sessions"
    }),
    cookie: { secure: false, httpOnly: true, sameSite: "lax" } // Ensures cookies work
}));

app.get('/', (req, res) => {
    res.send("<h1>Welcome to the Medical Appointment Booking System Backend</h1>");
});

app.get('/users', async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch users" });
    }
});


app.use('/auth', authRoutes);
app.use('/appointments', appointmentRoutes);
app.use('/prescriptions', prescriptionRoutes);
app.use('/api/chatbot', chatbotRoutes); 


app.get("/auth/session", (req, res) => {
    console.log("📌 Session data:", req.session); // Debugging
    if (req.session && req.session.user) {
        res.json(req.session.user);
    } else {
        res.status(401).json({ error: "User not logged in" });
    }
});


app.listen(5000, () => console.log("🚀 Server running on port 5000"));
