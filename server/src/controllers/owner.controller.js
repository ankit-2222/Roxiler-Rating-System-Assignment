import prisma from '../prisma.js';

export async function myStoreRatings(req, res, next) {
  try {
    const ownerId = req.user.id;
    const store = await prisma.store.findFirst({ where: { ownerId }, include: { ratings: { include: { user: true } } } });
    if (!store) return res.json({ data: [], average: 0 });
    const data = store.ratings.map(r => ({ id: r.id, userId: r.userId, userName: r.user.name, value: r.value }));
    const avg = store.ratings.length ? (store.ratings.reduce((a,b)=>a+b.value,0) / store.ratings.length) : 0;
    res.json({ data, average: avg });
  } catch (e) { next(e); }
}
