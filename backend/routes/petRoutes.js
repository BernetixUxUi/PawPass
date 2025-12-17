const express = require("express");
const Pet = require("../models/Pet");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// 🔹 Dodawanie zwierzęcia
router.post("/", authMiddleware, async (req, res) => {
    try {
        const { name, species, age, chipNumber, allergies, sterilized } = req.body;
        console.log("Received pet data:", req.body);  // Logowanie danych wysyłanych z frontendu

        const pet = new Pet({
            owner: req.user.id,  // Pobieramy ID użytkownika z tokena
            name,
            species,
            age,
            chipNumber,
            allergies,
            sterilized,
        });

        await pet.save();
        console.log("Pet added successfully:", pet);  // Logowanie udanego dodania zwierzaka
        res.status(201).json(pet);
    } catch (error) {
        console.error("Error during pet adding:", error);  // Logowanie błędów
        res.status(500).json({ message: "Błąd serwera", error: error.message });
    }
});


// 🔹 Pobieranie zwierząt użytkownika
router.get("/", authMiddleware, async (req, res) => {
    try {
        const pets = await Pet.find({ owner: req.user.id });
        res.json(pets);
    } catch (error) {
        res.status(500).json({ message: "Błąd serwera", error: error.message });
    }
});

// 🔹 Edycja zwierzęcia
router.put("/:id", authMiddleware, async (req, res) => {
    try {
        const pet = await Pet.findOneAndUpdate(
            { _id: req.params.id, owner: req.user.id },
            req.body,
            { new: true }
        );

        if (!pet) return res.status(404).json({ message: "Zwierzę nie znalezione" });

        res.json(pet);
    } catch (error) {
        res.status(500).json({ message: "Błąd serwera", error: error.message });
    }
});

// 🔹 Usuwanie zwierzęcia
router.delete("/:id", authMiddleware, async (req, res) => {
    try {
        const pet = await Pet.findOneAndDelete({ _id: req.params.id, owner: req.user.id });

        if (!pet) return res.status(404).json({ message: "Zwierzę nie znalezione" });

        res.json({ message: "Zwierzę usunięte" });
    } catch (error) {
        res.status(500).json({ message: "Błąd serwera", error: error.message });
    }
});

module.exports = router;
