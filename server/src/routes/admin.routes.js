import { Router } from 'express';
import { dashboard, createUser, createStore, listStores, listUsers, userDetails } from '../controllers/admin.controller.js';
import { requireAuth, requireRole } from '../middleware/auth.js';
import { nameValidator, addressValidator, emailValidator, passwordValidator } from '../utils/validators.js';

const r = Router();

r.use(requireAuth, requireRole('ADMIN'));

r.get('/dashboard', dashboard);

r.post('/users', [nameValidator, emailValidator, addressValidator, passwordValidator], createUser);
r.get('/users', listUsers);
r.get('/users/:id', userDetails);

r.post('/stores', [
  nameValidator.withMessage('Name 20-60 chars for store as well'),
  emailValidator,
  addressValidator
], createStore);
r.get('/stores', listStores);

export default r;
