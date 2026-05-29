import mongoose from "mongoose";
const chatschema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Auth",
        required:true,
    },
    chats:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Chat",
        required:true,
    },
    content: {
        type: String,
        trim: true,
        required:true,
    },
},
    { timeStamps: true },
);
const Message = mongoose.model("Message", chatschema);

export default Message;