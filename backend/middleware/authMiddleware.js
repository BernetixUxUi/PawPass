const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
    const token = req.header("Authorization");

    if (!token) {
        console.log("❌ Brak tokena w żądaniu!");
        return res.status(401).json({ message: "Brak tokena, autoryzacja odmówiona" });
    }

    try {
        console.log("🔍 Otrzymany token:", token);
        const decoded = jwt.verify(token.replace("Bearer ", ""), process.env.JWT_SECRET);
        req.user = decoded;
        console.log("✅ Token poprawny! Użytkownik:", decoded);
        next();
    } catch (error) {
        console.error("❌ BŁĄD JWT:", error);
        res.status(401).json({ message: "Nieprawidłowy token" });
    }
};

module.exports = authMiddleware;
