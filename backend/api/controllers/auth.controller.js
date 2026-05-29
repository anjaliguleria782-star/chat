import Auth from "../models/auth.schema.js";
import { genToken } from "../../utils/gentoken.js";

export const signup = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }

        const User = await Auth.findOne({ email });
        if (User) {
            return res.status(400).json({
                message: "User already exists",
            });
        }

        const newUser = await Auth.create({
            username,
            email,
            password,
        });
        res.status(201).json({
            message: "User created successfully",
            data: {
                id: newUser._id,
                username: newUser.username,
                email: newUser.email,
            }
        });

    } catch (err) {
        res.status(500).json({
            message: "err.message",
        });
    }
};

export const signin = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required",
            });
        }
        const User = await Auth.findOne({ email });
        if (!User) {
            return res.status(400).json({
                message: "user not found",
            });
        }
        const isMatch = await User.comparePassword(password);
        if (!isMatch) {
            return res.status(400).json({
                message: "invalid password",
            });
        }

        const token = await genToken(User._id, User.email, User.username);
        if (!token) {
            return res.status(500).json({
                message: "token generation failed",
            });
        }
        res.status(200).cookies("token", token, {
            httpOnly: true,
            secure: false,
            samesite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        }).json({
            message: "User signed in successfully",
            data: {
                id: User._id,
                username: User.username,
                email: User.email,
            }
        });

    } catch (err) {
        res.status(500).json({
            message: "err.message",
        });
    }
};

export const logout = async (req, res, next) => {
  try {
    return res
      .status(200)
      .clearCookie("token", {
        httpOnly: true,
        secure: false,
        sameSite: "strict",
      })
      .json({
        message: "logout successfully",
      });
  } catch (err) {
    return res.status(500).json({
      message: err.message,
    });
  }
};


export const getUsers = async (req, res, next) => {
  try {

    const users = await Auth.find({ "_id": { "$ne": new ObjectId(req.user.id) } }).select("-password");

    if (users.length === 0) {
      return res.status(400).json({
        message: "No users Found"
      })
    }

    return res.status(200).json({
      message: "success",
      data: users
    })

  } catch (err) {
    return res.status(500).json({
      message: err.message
    })
  }
}