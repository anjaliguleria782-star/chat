import jwt from "jsonwebtoken";

export const genToken = async (user) => {
    return jwt.sign({ 
        id: user._id },
        process.env.JWT_SECRET,
        { expiresIn: "7d" }
    );
};