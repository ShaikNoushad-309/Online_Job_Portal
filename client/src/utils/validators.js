export const validateEmail = (email) => {
    if (!email) return "Email is required";
    if (!/^\S+@\S+\.\S+$/.test(email)) return "Enter a valid email";
    return null;
};

export const validatePassword = (password) => {
    if (!password) return "Password is required";
    if (password.length < 6) return "Password must be at least 6 characters";
    return null;
};

export const validateRequired = (value, fieldName = "This field") => {
    if (!value || (typeof value === "string" && !value.trim()))
        return `${fieldName} is required`;
    return null;
};

export const validateSalary = (min, max) => {
    if (min && max && Number(min) > Number(max))
        return "Minimum salary cannot exceed maximum salary";
    return null;
};

export const validateFileType = (file, allowed = ["application/pdf"]) => {
    if (!file) return "No file selected";
    if (!allowed.includes(file.type)) return "File type not supported";
    return null;
};

export const validateFileSize = (file, maxMB = 5) => {
    if (!file) return "No file selected";
    if (file.size > maxMB * 1024 * 1024) return `File must be under ${maxMB}MB`;
    return null;
};