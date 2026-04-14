const mongoose = require("mongoose");
const crypto   = require("crypto");

const tokenSchema = new mongoose.Schema({
    user: {
        type:     mongoose.Schema.Types.ObjectId,
        ref:      "User",
        required: true,
    },
    token: {
        type:     String,
        required: true,
    },
    type: {
        type:    String,
        enum:    ["passwordReset", "emailVerification"],
        default: "passwordReset",
    },
    expiresAt: {
        type:    Date,
        default: () => new Date(Date.now() + 60 * 60 * 1000), // 1 hour
    },
});

// Auto-delete expired tokens
tokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

// Static: generate a random hex token
tokenSchema.statics.generateToken = function () {
    return crypto.randomBytes(32).toString("hex");
};

module.exports = mongoose.model("Token", tokenSchema);