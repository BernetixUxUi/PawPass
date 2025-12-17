require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const petRoutes = require("./routes/petRoutes");
const medicalRoutes = require("./routes/medicalRoutes");
const medicalRecordsRoutes = require('./routes/medicalRecordRoutes');
const vaccinationRoutes = require('./routes/vaccinationsRoutes');
const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Połączenie z MongoDB
mongoose.connect(process.env.DATABASE_URL)
    .then(() => console.log("✅ Połączono z MongoDB"))
    .catch((err) => console.error("❌ Błąd połączenia z MongoDB:", err));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/pets", petRoutes);
app.use("/api/medical", medicalRoutes);
app.use("/api/medicalRecords", medicalRecordsRoutes)
app.use('/api', vaccinationRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Serwer działa na porcie ${PORT}`);
});
