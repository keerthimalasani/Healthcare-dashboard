const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/hospital_db');

// Schemas
const Doctor = mongoose.model('Doctor', new mongoose.Schema({
    name: String, specialty: String, imageUrl: String, bio: String
}));

const Patient = mongoose.model('Patient', new mongoose.Schema({
    name: String, age: Number, phone: String, bedNo: String, appointmentDate: Date,
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: 'Doctor' }
}));

// Routes
app.get('/api/doctors', async (req, res) => res.json(await Doctor.find()));
app.get('/api/patients', async (req, res) => res.json(await Patient.find().populate('doctorId')));

app.post('/api/patients', async (req, res) => {
    await new Patient(req.body).save();
    res.json({ success: true });
});

// Seed 15 Doctors
async function seedData() {
    if ((await Doctor.countDocuments()) === 0) {
        await Doctor.insertMany([
            { name: "Dr. Ananya Sharma", specialty: "Cardiologist", imageUrl: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400" },
            { name: "Dr. Rajesh Verma", specialty: "Neurologist", imageUrl: "https://images.unsplash.com/photo-1622253692010-333f2da60415?w=400" },
            { name: "Dr. Priya Iyer", specialty: "Pediatrician", imageUrl: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=400" },
            { name: "Dr. Vikram Singh", specialty: "Orthopedic Surgeon", imageUrl: "https://images.unsplash.com/photo-1637763773300-3343a41b5536?w=400" },
            { name: "Dr. Sunita Rao", specialty: "Dermatologist", imageUrl: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400" },
            { name: "Dr. Amit Kumar", specialty: "General Physician", imageUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400" },
            { name: "Dr. Neha Gupta", specialty: "Ophthalmologist", imageUrl: "https://images.unsplash.com/photo-1579684385127-1ecd15d5bfbcc?w=400" },
            { name: "Dr. Rahul Mehta", specialty: "Dentist", imageUrl: "https://images.unsplash.com/photo-1588776814546-1ff5372af6a7?w=400" },
            { name: "Dr. Kavitha Reddy", specialty: "Oncologist", imageUrl: "https://images.unsplash.com/photo-1551076805-e186a033534a?w=400" },
            { name: "Dr. Sanjay Dutt", specialty: "ENT Specialist", imageUrl: "https://images.unsplash.com/photo-1629904869348-18e326759714?w=400" },
            { name: "Dr. Meera Nair", specialty: "Gynecologist", imageUrl: "https://images.unsplash.com/photo-1590611936768-141203061266?w=400" },
            { name: "Dr. Rohan Gupta", specialty: "Physiotherapist", imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400" },
            { name: "Dr. Sneha Patil", specialty: "Psychiatrist", imageUrl: "https://images.unsplash.com/photo-1607962837359-5e7e88f86776?w=400" },
            { name: "Dr. Arjun Kapoor", specialty: "Gastroenterologist", imageUrl: "https://images.unsplash.com/photo-1505751172876-fa1923c5c5ad?w=400" },
            { name: "Dr. Tanya Sharma", specialty: "Radiologist", imageUrl: "https://images.unsplash.com/photo-1583912267683-16a3a41a46b5?w=400" }
        ]);
        console.log("Database seeded with 15 doctors.");
    }
}
seedData();

app.listen(5000, () => console.log('Server running on http://localhost:5000'));