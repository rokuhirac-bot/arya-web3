const db = require('./db');

async function createCourse({ title, price, video_url, duration=0, instructor_id=1 }){
  const r = await db.query(
    'INSERT INTO courses(title, description, price, instructor_id, video_url, duration) VALUES($1,$2,$3,$4,$5,$6) RETURNING id,title',
    [title || 'Untitled', '', price||0, instructor_id, video_url||'', duration]
  );
  return r.rows[0];
}

async function addCreditsForUpload({ userId, courseId, durationSec }){
  const credits = durationSec >= 300 ? 10 : 0;
  if(credits > 0){
    await db.query('UPDATE users SET credits = credits + $1 WHERE id=$2', [credits, userId]);
    await db.query('INSERT INTO transactions(user_id, amount, type, details) VALUES($1,$2,$3,$4)', [userId, credits, 'earn', `upload:${courseId}`]);
  }
  return credits;
}

module.exports = { createCourse, addCreditsForUpload };
