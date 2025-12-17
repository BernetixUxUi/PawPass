// /backend/routes/vaccinationsRoutes.js
const express = require("express");
const Vaccination = require("../models/Vaccination");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// 🔹 Pobieranie szczepień dla konkretnego zwierzaka
router.get("/vaccinations/:petId", authMiddleware, async (req, res) => {
    try {
        // Pobieranie szczepień dla zwierzaka o podanym petId
        const vaccinations = await Vaccination.find({ pet: req.params.petId })
            .sort({ date: -1 }); // Posortowane po dacie w kolejności malejącej (od najnowszych)

        if (!vaccinations) {
            return res.status(404).json({ message: "No vaccinations found for this pet" });
        }

        res.json(vaccinations); // Zwracamy szczepienia
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error", error: error.message });
    }
});

module.exports = router;
