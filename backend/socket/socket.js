import { Chat } from "../api/models/chat.schema.js";
import Message from "../api/models/message.schema.js";
export const setupSocket = (io) => {
    io.on("connection", (socket) => {
        console.log("user connected", socket.id);

        // join chat 
        socket.on("join_chat", (chatId) => {
            socket.join(chatId);
            console.log(`user with id ${socket.id} joined room ${chatId}`);
        });

        //create message
        socket.on("send_message", async (data) => {
            try {
                const { sender, content, chats: chatId } = data;
                let newMessage = await Message.create({
                    sender,
                    content,
                    chats: chatId,
                });

                newMessage = await newMessage.populate("sender", "name email");
                newMessage = await newMessage.populate("chats");

                await Chat.findByIdAndUpdate(chatId, {
                    lastMessage: newMessage._id,
                });
                io.to(chatId).emit("receive_message", newMessage);

            } catch (err) {
                console.error("Error sending message:", err);
            }
        });

        //send message
        socket.on("disconnect", () => {
            console.log("user disconnected", socket.id);
        });
    });
};