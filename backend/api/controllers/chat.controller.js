import { Chat } from "../models/chat.schema.js";
import { genToken } from "../../utils/gentoken.js";

export const createChat = async (req, res, next) => {
    try {
        let { users, isGroupChat, chatname } = req.body;
        const loggedInUser = req.user._id;

        if (!users || users.length === 0) {
            return res.status(400).json({
                message: "users are required",
            });
        }
        if (!isGroupChat) {
            users.push(loggedInUser);

            let chatExist = await Chat.findOne({
                isGroupChat: false,
                users: {
                    $all: users,
                },
                $expr: {
                    $eq: [{ $size: "$users" }, users.length]
                },
            }).populate(
                "users", "-password").populate("latestMessage");

            if (chatExist) {
                return res.status(200).json(chatExist);
            }

            const chat = await Chat.create({
                isGroupChat: false,
                chatname: "sender",
                users,
            });
            const newChat = await Chat.findById(chat._id).populate(
                "users",
                "-password"
            );
            return res.status(201).json(newChat);
            
        }
// group chat
         users.push(loggedInUser);
        const chat = await Chat.create({
                isGroupChat,
                chatname,
                users,
                isgroupadmin: loggedInUser,
            });
            const newgroupchat = await Chat.findById(chat._id).populate(
                "users",
                "-password"
            );
            return res.status(201).json(newgroupchat);
            
    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};




