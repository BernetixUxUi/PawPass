const express = require("express");
const MedicalRecord = require("../models/MedicalRecord");
const Vaccination = require("../models/Vaccination");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// 🔹 Dodawanie wpisu medycznego
router.post("/records", authMiddleware, async (req, res) => {
    try {
        const { pet, vetName, description } = req.body;

        const record = new MedicalRecord({
            pet,
            vetName,
            description
        });

        await record.save();
        res.status(201).json(record);
    } catch (error) {
        res.status(500).json({ message: "Błąd serwera", error: error.message });
    }
});

// 🔹 Pobieranie wpisów medycznych dla zwierzaka
router.get("/records/:petId", authMiddleware, async (req, res) => {
    try {
        const records = await MedicalRecord.find({ pet: req.params.petId });
        res.json(records);
    } catch (error) {
        res.status(500).json({ message: "Błąd serwera", error: error.message });
    }
});

// 🔹 Dodawanie szczepienia
router.post("/vaccinations", authMiddleware, async (req, res) => {
    try {
        const { pet, name, date, nextDose } = req.body;

        const vaccination = new Vaccination({
            pet,
            name,
            date,
            nextDose
        });

        await vaccination.save();
        res.status(201).json(vaccination);
    } catch (error) {
        res.status(500).json({ message: "Błąd serwera", error: error.message });
    }
});

// 🔹 Pobieranie szczepień dla zwierzaka
router.get("/vaccinations/:petId", authMiddleware, async (req, res) => {
    try {
        const vaccinations = await Vaccination.find({ pet: req.params.petId });
        res.json(vaccinations);
    } catch (error) {
        res.status(500).json({ message: "Błąd serwera", error: error.message });
    }
});

module.exports = router;
