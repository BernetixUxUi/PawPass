const mongoose = require("mongoose");

const MedicalRecordSchema = new mongoose.Schema({
    pet: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Pet",
        required: true
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    vetName: { type: String, required: true },
    date: { type: Date, default: Date.now },
    description: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("MedicalRecord", MedicalRecordSchema);
