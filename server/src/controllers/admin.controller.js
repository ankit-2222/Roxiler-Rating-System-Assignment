import prisma from '../prisma.js';
import bcrypt from 'bcryptjs';
import { validationResult } from 'express-validator';

export async function dashboard(req, res, next) {
  try {
    const [users, stores, ratings] = await Promise.all([
      prisma.user.count(),
      prisma.store.count(),
      prisma.rating.count()
    ]);
    res.json({ totalUsers: users, totalStores: stores, totalRatings: ratings });
  } catch (e) { next(e); }
}

export async function createUser(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { name, email, address, password, role } = req.body;
    const exists = await prisma.user.findUnique({ where: { email } });
    if (exists) return res.status(409).json({ error: 'Email already exists' });
    const hash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({ data: { name, email, address, password: hash, role } });
    res.status(201).json({ id: user.id });
  } catch (e) { next(e); }
}

export async function createStore(req, res, next) {
  try {
    const { name, email, address, ownerId } = req.body;
    const store = await prisma.store.create({
      data: {
        name, email, address,
        owner: ownerId ? { connect: { id: ownerId } } : undefined
      }
    });
    res.status(201).json(store);
  } catch (e) { next(e); }
}

export async function listStores(req, res, next) {
  try {
    const { name, email, address, sortBy = 'name', sortOrder = 'asc', page = 1, pageSize = 20 } = req.query;
    const filters = [];
    if (name) filters.push({ name: { contains: String(name) } });
    if (email) filters.push({ email: { contains: String(email) } });
    if (address) filters.push({ address: { contains: String(address) } });
    
    const where = filters.length ? { AND: filters } : {};
    const skip = (Number(page) - 1) * Number(pageSize);
    const [items, total] = await Promise.all([
      prisma.store.findMany({
        where, skip, take: Number(pageSize),
        orderBy: { [sortBy]: sortOrder === 'desc' ? 'desc' : 'asc' },
        include: { ratings: true }
      }),
      prisma.store.count({ where })
    ]);
    const data = items.map(s => ({
      id: s.id, name: s.name, email: s.email, address: s.address,
      rating: s.ratings.length ? (s.ratings.reduce((a,b)=>a+b.value,0) / s.ratings.length) : 0
    }));
    res.json({ data, total });
  } catch (e) { next(e); }
}

export async function listUsers(req, res, next) {
  try {
    const { name, email, address, role, sortBy = 'name', sortOrder = 'asc', page = 1, pageSize = 20 } = req.query;
    const filters = [];
    if (name) filters.push({ name: { contains: String(name) } });
    if (email) filters.push({ email: { contains: String(email) } });
    if (address) filters.push({ address: { contains: String(address) } });
    if (role) filters.push({ role });
    
    const where = filters.length ? { AND: filters } : {};
    const skip = (Number(page) - 1) * Number(pageSize);
    const [items, total] = await Promise.all([
      prisma.user.findMany({
        where, skip, take: Number(pageSize),
        orderBy: { [sortBy]: sortOrder === 'desc' ? 'desc' : 'asc' },
        include: { store: true, ratings: true }
      }),
      prisma.user.count({ where })
    ]);
    const data = items.map(u => ({
      id: u.id, name: u.name, email: u.email, address: u.address, role: u.role,
      rating: u.role === 'OWNER' ? (u.store
        ? (u.store.ratings.length ? (u.store.ratings.reduce((a,b)=>a+b.value,0)/u.store.ratings.length) : 0)
        : 0) : undefined
    }));
    res.json({ data, total });
  } catch (e) { next(e); }
}

export async function userDetails(req, res, next) {
  try {
    const id = Number(req.params.id);
    const u = await prisma.user.findUnique({
      where: { id },
      include: { store: { include: { ratings: true } } }
    });
    if (!u) return res.status(404).json({ error: 'Not found' });
    const response = {
      id: u.id, name: u.name, email: u.email, address: u.address, role: u.role,
    };
    if (u.role === 'OWNER') {
      const avg = u.store?.ratings?.length ? (u.store.ratings.reduce((a,b)=>a+b.value,0)/u.store.ratings.length) : 0;
      response.rating = avg;
    }
    res.json(response);
  } catch (e) { next(e); }
}
