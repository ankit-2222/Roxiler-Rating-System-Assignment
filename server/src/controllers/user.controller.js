import prisma from '../prisma.js';
import bcrypt from 'bcryptjs';
import { validationResult } from 'express-validator';

export async function changePassword(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const id = req.user.id;
    const { password } = req.body;
    const hash = await bcrypt.hash(password, 10);
    await prisma.user.update({ where: { id }, data: { password: hash } });
    res.json({ ok: true });
  } catch (e) { next(e); }
}

export async function me(req, res, next) {
  try {
    const u = await prisma.user.findUnique({ where: { id: req.user.id } });
    res.json({ id: u.id, name: u.name, email: u.email, address: u.address, role: u.role });
  } catch (e) { next(e); }
}
