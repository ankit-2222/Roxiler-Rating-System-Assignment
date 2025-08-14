import { Router } from 'express';
import { listPublicStores, submitRating } from '../controllers/store.controller.js';
import { requireAuth } from '../middleware/auth.js';
import { ratingValidator } from '../utils/validators.js';

const r = Router();

// public listing (but enhanced for logged-in users to include myRating)
r.get('/', requireAuth, listPublicStores);

// submit / modify rating
r.post('/:storeId/ratings', requireAuth, [ratingValidator], submitRating);

export default r;
