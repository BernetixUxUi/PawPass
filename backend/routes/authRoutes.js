const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

const router = express.Router();

// Rejestracja użytkownika
router.post("/register", async (req, res) => {
    try {
        console.log("🔍 Otrzymano dane z rejestracji:", req.body);
        const { fullName, email, password } = req.body;

        // Sprawdzenie, czy użytkownik już istnieje
        let user = await User.findOne({ email });
        if (user) return res.status(400).json({ message: "Użytkownik już istnieje" });

        // Hashowanie hasła
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Tworzenie użytkownika, przypisujemy fullName do name
        user = new User({ name: fullName, email, password: hashedPassword });
        await user.save();

        // Generowanie tokena JWT
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

        res.status(201).json({ token, user });
    } catch (error) {
        console.error("❌ BŁĄD SERWERA:", error);
        res.status(500).json({ message: "Błąd serwera", error: error.message });
    }
});


// Logowanie użytkownika
router.post("/login", async (req, res) => {
    try {
        console.log("🔍 Rozpoczęto logowanie...");
        console.log("📩 Otrzymane dane:", req.body);

        const { email, password } = req.body;

        if (!email || !password) {
            console.log("❌ Brak emaila lub hasła!");
            return res.status(400).json({ message: "Podaj email i hasło" });
        }

        // Sprawdzenie, czy użytkownik istnieje
        const user = await User.findOne({ email });
        if (!user) {
            console.log("❌ Użytkownik nie znaleziony!");
            return res.status(400).json({ message: "Niepoprawne dane logowania" });
        }

        console.log("✅ Użytkownik znaleziony:", user.email);

        // Weryfikacja hasła
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log("❌ Niepoprawne hasło!");
            return res.status(400).json({ message: "Niepoprawne dane logowania" });
        }

        console.log("✅ Hasło poprawne!");

        // Generowanie tokena JWT
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "7d" });

        console.log("✅ Token wygenerowany:", token);
        res.json({ token, user });
    } catch (error) {
        console.error("❌ BŁĄD SERWERA:", error);
        res.status(500).json({ message: "Błąd serwera", error: error.message });
    }
});

module.exports = router;
