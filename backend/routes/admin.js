const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const db = require('../services/db');

const ADMIN_SECRET = process.env.ADMIN_SECRET || 'change_me_admin_secret';
const ADMIN_JWT_SECRET = process.env.ADMIN_JWT_SECRET || 'change_me_admin_jwt';

// admin login via secret
router.post('/login', async (req, res) => {
  const { secret } = req.body;
  if(secret === ADMIN_SECRET){
    const token = jwt.sign({ role: 'admin' }, ADMIN_JWT_SECRET, { expiresIn: '7d' });
    return res.json({ ok: true, token });
  }else{
    return res.json({ ok: false });
  }
});

function adminAuth(req, res, next){
  const auth = req.headers['authorization'] || req.headers['x-admin-token'];
  if(!auth) return res.status(401).json({ error: 'no token' });
  const token = auth.replace('Bearer ', '');
  try{
    const payload = jwt.verify(token, ADMIN_JWT_SECRET);
    if(payload.role !== 'admin') throw new Error('not admin');
    next();
  }catch(e){
    return res.status(403).json({ error: 'forbidden' });
  }
}

router.get('/stats', adminAuth, async (req, res) => {
  try{
    const users = await db.query('SELECT COUNT(*) as count FROM users');
    const courses = await db.query('SELECT COUNT(*) as count FROM courses');
    const tx = await db.query('SELECT COUNT(*) as count FROM transactions');
    res.json({ users: users.rows[0].count, courses: courses.rows[0].count, transactions: tx.rows[0].count });
  }catch(e){
    console.error(e);
    res.status(500).json({ error: 'db' });
  }
});

module.exports = router;
