import { Router } from 'express';
import { myStoreRatings } from '../controllers/owner.controller.js';
import { requireAuth, requireRole } from '../middleware/auth.js';

const r = Router();
r.use(requireAuth, requireRole('OWNER'));

r.get('/ratings', myStoreRatings);

export default r;
