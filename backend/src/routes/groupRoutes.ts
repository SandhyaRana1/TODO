// import { Router } from 'express';
// import {
//   createGroup,
//   getGroups,
//   getGroupById,
//   addMember,
//   removeMember,
//   deleteGroup,
// } from '../controllers/groupController';
// import { protect, adminOnly } from '../middleware/authMiddleware';

// const router = Router();

// // All routes require login
// router.use(protect);

// router.get('/', getGroups);                                    // All users
// router.get('/:id', getGroupById);                             // All users
// router.post('/', adminOnly, createGroup);                     // Admin only
// router.post('/:id/members', adminOnly, addMember);            // Admin only
// router.delete('/:id/members/:userId', adminOnly, removeMember); // Admin only
// router.delete('/:id', adminOnly, deleteGroup);                // Admin only

// export default router;
import { Router } from 'express';
import {
  createGroup,
  getGroups,
  getGroupById,
  getGroupTasks,
  addMember,
  removeMember,
  deleteGroup,
  generateInvite,
  getInviteInfo,
  signupViaInvite,
} from '../controllers/groupController';
import { protect, adminOnly } from '../middleware/authMiddleware';

const router = Router();

// ── Public invite routes (no auth required) ──────────────────────────────────
router.get('/invite/:token', getInviteInfo);
router.post('/invite/:token/signup', signupViaInvite);

// ── Protected routes ──────────────────────────────────────────────────────────
router.use(protect);

router.get('/', getGroups);
router.get('/:id', getGroupById);
router.get('/:id/tasks', getGroupTasks);                          // All members

router.post('/', adminOnly, createGroup);                         // Admin only
router.post('/:id/invite', adminOnly, generateInvite);            // Admin only
router.post('/:id/members', adminOnly, addMember);                // Admin only
router.delete('/:id/members/:userId', adminOnly, removeMember);   // Admin only
router.delete('/:id', adminOnly, deleteGroup);                    // Admin only

export default router;