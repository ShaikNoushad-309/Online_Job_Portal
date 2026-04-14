// Usage: authorise("employer")  or  authorise("admin", "employer")
const authorise = (...roles) => {

    // console.log("Check for resume upload middleware:");
    // console.log("Successfully reached authorise middleware after protect middleware");

    return (req, res, next) => {
        if (!req.user) {
            return res.status(401).json({ message: "Not authenticated" });
        }
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                message: `Access denied. Required role(s): ${roles.join(", ")}`,
            });
        }
        next();
    };
};

module.exports = { authorise };