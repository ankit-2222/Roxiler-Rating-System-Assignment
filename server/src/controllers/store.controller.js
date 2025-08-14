import prisma from '../prisma.js';
import { validationResult } from 'express-validator';

export async function listPublicStores(req, res, next) {
  try {
    const userId = req.user?.id;
    const { name, address, sortBy = 'name', sortOrder = 'asc', page = 1, pageSize = 20 } = req.query;
    const where = {
      AND: [
        name ? { name: { contains: String(name) } } : {},
        address ? { address: { contains: String(address) } } : {},
      ]
    };
    const skip = (Number(page) - 1) * Number(pageSize);
    const items = await prisma.store.findMany({
      where, skip, take: Number(pageSize),
      orderBy: { [sortBy]: sortOrder === 'desc' ? 'desc' : 'asc' },
      include: { ratings: true }
    });
    const total = await prisma.store.count({ where });
    const data = items.map(s => {
      const overall = s.ratings.length ? (s.ratings.reduce((a,b)=>a+b.value,0) / s.ratings.length) : 0;
      const mine = userId ? s.ratings.find(r => r.userId === userId)?.value : null;
      return { id: s.id, name: s.name, address: s.address, overallRating: overall, myRating: mine };
    });
    res.json({ data, total });
  } catch (e) { next(e); }
}

export async function submitRating(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const userId = req.user.id;
    const storeId = Number(req.params.storeId);
    const { value } = req.body;

    const store = await prisma.store.findUnique({ where: { id: storeId } });
    if (!store) return res.status(404).json({ error: 'Store not found' });

    const upsert = await prisma.rating.upsert({
      where: { userId_storeId: { userId, storeId } },
      update: { value },
      create: { userId, storeId, value }
    });
    res.status(201).json(upsert);
  } catch (e) { next(e); }
}
