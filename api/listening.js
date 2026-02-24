// 简要示例（Node.js + Express）
// GET /api/v1/listening/word-practice?level={level}&count={n}
// POST /api/v1/listening/word-practice/submit
const express = require('express');
const router = express.Router();

// 示例：从题库拉题（伪实现）
router.get('/word-practice', async (req, res) => {
  const level = req.query.level || 'basic';
  const count = parseInt(req.query.count || '10', 10);
  // TODO: 从 DB 按 level 拉题并返回 audio_url, id, type, options
  const items = await dbFetchWords(level, count);
  res.json({ ok: true, items });
});

// 提交并自动判分
router.post('/word-practice/submit', async (req, res) => {
  const { userId, attemptId, answers } = req.body;
  if (!userId || !answers) return res.status(400).json({ ok: false, error: 'missing' });

  const results = [];
  let correctCount = 0;
  for (const ans of answers) {
    // ans = { questionId, answer }
    const q = await dbGetWord(ans.questionId);
    const isCorrect = normalize(ans.answer) === normalize(q.word);
    results.push({
      questionId: ans.questionId,
      isCorrect,
      correctAnswer: q.word
    });
    if (isCorrect) correctCount++;
  }
  const score = Math.round((correctCount / answers.length) * 100);
  // 保存 attempt 结果到 DB（伪函数）
  await dbSaveAttempt({ userId, attemptId, results, score });
  res.json({ ok: true, score, correctCount, total: answers.length, results });
});

module.exports = router;

// helper placeholders
function normalize(s = '') { return String(s).trim().toLowerCase(); }
async function dbFetchWords(level, count) { return []; }
async function dbGetWord(id) { return { word: 'example' }; }
async function dbSaveAttempt(payload) { return true; }