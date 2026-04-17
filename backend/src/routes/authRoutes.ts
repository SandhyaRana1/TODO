import { Router } from 'express';
import { signup, register, login, logout, getMe } from '../controllers/authController';
import { protect, adminOnly } from '../middleware/authMiddleware';

const router = Router();

router.post('/signup', signup);                          // Public
router.post('/register', protect, adminOnly, register);  // Admin only
router.post('/login', login);                            // Public
router.post('/logout', protect, logout);                 // Logged in
router.get('/me', protect, getMe);                       // Logged in

export default router;