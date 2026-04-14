const jwt = require("jsonwebtoken");

/**
 * Generate a signed JWT and optionally attach it as an httpOnly cookie.
 */
const generateToken = (res, userId) => {
    const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE || "7d",
    });

    if (res) {
        res.cookie("token", token, {
            httpOnly: true,
            secure:   process.env.NODE_ENV === "production",
            sameSite: "strict",
            maxAge:   7 * 24 * 60 * 60 * 1000, // 7 days
        });
    }

    return token;
};

/**
 * Clear the auth cookie on logout.
 */
const clearToken = (res) => {

    // res.clearCookie("token");

    res.cookie("token", "", {
        httpOnly: true,
        expires:  new Date(0),
    });
};

module.exports = { generateToken, clearToken };