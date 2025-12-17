const express = require('express');
const MedicalRecord = require('../models/MedicalRecord');
const authMiddleware = require('../middleware/authMiddleware'); // Middleware do autoryzacji

const router = express.Router();

// 🔹 Pobieranie historii medycznej zwierzaka
router.get('/treatment-history', authMiddleware, async (req, res) => {
    try {
        const userId = req.user.id;  // Pobieramy ID użytkownika z tokena

        // Pobieramy wszystkie rekordy medyczne powiązane z danym użytkownikiem
        const medicalRecords = await MedicalRecord.find({ owner: userId })
            .populate('pet', 'name species') // Łączenie z kolekcją Pet, aby pobrać nazwę i gatunek zwierzaka
            .sort({ date: -1 });  // Sortowanie po dacie w kolejności malejącej (od najnowszych)

        res.json(medicalRecords);  // Zwracamy dane do frontend'u
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// 🔹 Dodawanie nowego wpisu medycznego
router.post('/treatment-history', authMiddleware, async (req, res) => {
    try {
        const { pet, vetName, description, date } = req.body;
        const userId = req.user.id;  // Pobieramy ID użytkownika z tokena

        // Tworzenie nowego wpisu medycznego
        const newRecord = new MedicalRecord({
            pet,
            vetName,
            description,
            date,
            owner: userId,  // Dodajemy właściciela
        });

        // Zapisanie nowego wpisu do bazy
        await newRecord.save();

        res.status(201).json({ message: 'Medical record added successfully', record: newRecord });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
