import { Router } from 'express';
import { changePassword, me } from '../controllers/user.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { passwordValidator } from '../utils/validators.js';

const r = Router();

r.get('/me', requireAuth, me);
r.put('/me/password', requireAuth, [passwordValidator], changePassword);

export default r;
