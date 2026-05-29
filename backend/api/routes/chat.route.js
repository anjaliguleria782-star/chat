import express from 'express';
import { createChat } from '../controllers/chat.controller.js';
import { protect} from '../midlleware/auth.midlleware.js';

const router = express.Router();
router.get('/create', protect, createChat);

export default router;