// server.js
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads'),
  filename: (req, file, cb) => cb(null, `video_${Date.now()}${path.extname(file.originalname)}`)
});
const upload = multer({ storage });

app.use(express.static('.'));
app.use('/uploads', express.static('uploads'));

app.post('/upload-endpoint', upload.single('video'), (req, res) => {
  console.log('Received file:', req.file.filename);
  res.send('Video uploaded successfully!');
});

app.get('/list-videos', (req, res) => {
  fs.readdir('uploads', (err, files) => {
    if (err) return res.status(500).json({ error: 'Could not list videos.' });
    const videos = files.filter(f => f.endsWith('.webm'));
    res.json(videos);
  });
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
