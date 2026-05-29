import { timeStamp } from "console";
import mongoose from "mongoose";


const chatschema = new mongoose.Schema({
    chatname: {
        type: String,
        trim: true,
    },
    isGroupChat: {
        type: Boolean,
        default: false,
    },
    isgroupadmin: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Auth",
    },
    users: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Auth",
    },
    ],
    latestMessage: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Message",
    },

},
    { timeStamps: true },
);
export const Chat = mongoose.model("Chat", chatschema);