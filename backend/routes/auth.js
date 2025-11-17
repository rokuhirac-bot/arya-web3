const express = require('express');
const router = express.Router();
const db = require('../services/db');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');

const JWT_SECRET = process.env.JWT_SECRET || 'change_this_jwt_secret';

// register
router.post('/register', 
  body('email').isEmail(),
  body('username').isLength({ min: 3 }),
  body('password').isLength({ min: 6 }),
  async (req, res) => {
  const errors = validationResult(req);
  if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
  const { email, username, password } = req.body;
  try{
    const r = await db.query('INSERT INTO users(username,email,credits) VALUES($1,$2,$3) RETURNING id, username, email, credits', [username, email, 0]);
    const user = r.rows[0];
    const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '30d' });
    res.json({ ok: true, user, token });
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'db' });
  }
});

// login (demo: accept email)
router.post('/login', 
  body('email').isEmail(),
  async (req, res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    const { email } = req.body;
    try{
      const r = await db.query('SELECT id, username, email, credits FROM users WHERE email=$1 LIMIT 1', [email]);
      if(r.rowCount === 0) return res.status(401).json({ error: 'no user' });
      const user = r.rows[0];
      const token = jwt.sign({ id: user.id }, JWT_SECRET, { expiresIn: '30d' });
      res.json({ ok: true, user, token });
    }catch(e){
      console.error(e);
      res.status(500).json({ error: 'db' });
    }
});

// me
router.get('/me', async (req, res) => {
  const auth = req.headers.authorization;
  if(!auth) return res.status(200).json({ user: null });
  const token = auth.replace('Bearer ', '');
  try{
    const payload = jwt.verify(token, JWT_SECRET);
    const r = await db.query('SELECT id, username, email, credits, created_at FROM users WHERE id=$1', [payload.id]);
    if(r.rowCount===0) return res.json({ user: null });
    res.json({ user: r.rows[0] });
  }catch(e){
    return res.json({ user: null });
  }
});

router.post('/logout', (req, res) => {
  res.json({ ok: true });
});

module.exports = router;
