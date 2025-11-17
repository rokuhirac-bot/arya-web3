const express = require('express');
const router = express.Router();
const db = require('../services/db');

router.get('/', async (req, res) => {
  try{
    const r = await db.query('SELECT id, title, description, price, video_url FROM courses ORDER BY id DESC LIMIT 50');
    res.json({ courses: r.rows });
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'db' });
  }
});

module.exports = router;
