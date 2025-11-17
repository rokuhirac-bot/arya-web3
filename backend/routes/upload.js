const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { createCourse, addCreditsForUpload } = require('../services/credits');
const { body, validationResult } = require('express-validator');
const { v2: cloudinary } = require('cloudinary');
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const ffprobe = require('ffprobe-static');
const cp = require('child_process');
const sanitize = require('sanitize-filename');

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || '',
  api_key: process.env.CLOUDINARY_API_KEY || '',
  api_secret: process.env.CLOUDINARY_API_SECRET || ''
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'skillshare_videos',
    resource_type: 'video',
    format: async (req, file) => 'mp4',
    public_id: (req, file) => Date.now() + '-' + sanitize(file.originalname.replace(/\.[^/.]+$/, ""))
  }
});

const upload = multer({ storage });

const router = express.Router();

router.post('/', upload.single('video'),
  body('title').isLength({ min: 1 }).trim().escape(),
  body('price').optional().isInt({ min: 0 }),
  async (req, res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });
    try{
      const { file } = req;
      const { title, price } = req.body;
      if(!file) return res.status(400).json({ error: 'no file' });
      // Cloudinary returns file.path or file.result depending on storage; multer-storage-cloudinary sets file.path
      const videoUrl = file.path || file.location || file.secure_url;
      // For duration, use ffprobe - requires a temp download or fetch. Cloudinary can provide duration via API.
      let durationSec = 0;
      try{
        // get resource info from cloudinary
        const info = await cloudinary.api.resource(file.filename || file.public_id, { resource_type: 'video' });
        durationSec = info.duration || 0;
      }catch(e){
        // fallback
        durationSec = 0;
      }
      const course = await createCourse({ title, price: Number(price||0), video_url: videoUrl, duration: Math.floor(durationSec) });
      const awarded = await addCreditsForUpload({ userId: 1, courseId: course.id, durationSec: Math.floor(durationSec) });
      res.json({ ok: true, course, awarded, durationSec });
    }catch(err){
      console.error(err);
      res.status(500).json({ error: 'upload failed' });
    }
});

module.exports = router;
