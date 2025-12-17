const mongoose = require("mongoose");

const PetSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    name: { type: String, required: true },
    species: { type: String, enum: ["Dog", "Cat"], required: true },
    age: { type: Number, required: true },
    chipNumber: { type: String, unique: true, sparse: true },
    allergies: { type: String },
    sterilized: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model("Pet", PetSchema);
