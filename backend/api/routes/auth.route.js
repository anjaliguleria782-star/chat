import express from "express";
import authschema from "../models/auth.schema.js";

import { signup, signin } from "../controllers/auth.controller.js";
import { logout } from "../controllers/auth.controller.js";
import { getUsers } from "../controllers/auth.controller.js";
import { protect } from "../midlleware/auth.midlleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/signin", signin);
router.post("/logout", logout);
router.get("/get-users", protect, getUsers);

export default router;