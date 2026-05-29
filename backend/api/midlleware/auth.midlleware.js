import jwt from "jsonwebtoken";

export const protect = async(req, res, next )=>{
    try{
const token= req.cookies.token
if(!token){
    return res.status(401).json({
        message:"not authorized",
    });
}
    const decoded = await jwt.verify(token, process.env.JWT_SECRET);
    if(!decoded){
        return res.status(401).json({
            message:"not authorized",
        });
    }
    req.user = decoded;
    next();
    }
    catch(err){
        res.status(500).json({
            message:err.message,
        });
    }
}