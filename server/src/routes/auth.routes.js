import { Router } from 'express';
import { signup, login } from '../controllers/auth.controller.js';
import { nameValidator, addressValidator, emailValidator, passwordValidator } from '../utils/validators.js';

const r = Router();

// Normal user signup
r.post('/signup', [nameValidator, emailValidator, addressValidator, passwordValidator], signup);

// Login for all roles
r.post('/login', login);

export default r;
