// 简要示例：上传口语录音（Node.js + Express + multer）
// POST /api/v1/speaking/submit (multipart/form-data)
const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();
const upload = multer({ dest: path.join(__dirname, '../uploads/speaking/') });

router.post('/submit', upload.single('audio'), async (req, res) => {
  // fields: userId, questionId, metadata...
  const { userId, questionId } = req.body;
  if (!req.file) return res.status(400).json({ ok: false, error: 'no audio' });

  // 保存文件记录到 DB，状态为待批改
  const submission = {
    userId,
    questionId,
    audioPath: req.file.path,
    status: 'pending',
    createdAt: new Date()
  };
  await saveSpeakingSubmission(submission);
  res.json({ ok: true, submissionId: 'tmp-id', status: 'pending' });
});

module.exports = router;

// placeholder
async function saveSpeakingSubmission(s) { return true; }