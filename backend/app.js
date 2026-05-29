import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import cookieparser from "cookie-parser";


import authRoute from "./api/routes/auth.route.js";
import chatRoute from "./api/routes/chat.route.js";
import messageRoute from "./api/routes/message.route.js";

const app = express();
dotenv.config();
app.use(cookieparser());

app.use(
    cors({
        origin: "http://localhost:5173",
        credentials: true,
    })
);
app.use(express.json());

//midlleware
app.use("/api/auth", authRoute);
app.use("/api/chat", chatRoute);
app.use("/api/messages", messageRoute);
//import routes

export default app;