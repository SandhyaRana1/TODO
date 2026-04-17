import { Router } from 'express';
import { getUsers, deleteUser } from '../controllers/userController';
import { protect, adminOnly } from '../middleware/authMiddleware';

const router = Router();

router.use(protect, adminOnly);

router.get('/', getUsers);
router.delete('/:id', deleteUser);

export default router;