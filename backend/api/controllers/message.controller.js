import Message from "../models/message.schema.js";

export const getMessages = async (req, res, next) => {
    try {
        const chatId = req.params;

        const messages = await Message.find({ chats: chatId })
            .populate("sender", "name email")
            .populate("chats");

        res.status(200).json(messages);

    } catch (err) {
        res.status(500).json({
            message: err.message,
        });
    }
};
