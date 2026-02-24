// 简单自动判分示例（用于选择题/填空/听写）
function gradeQuestion(question, userAnswer) {
  // question: { type, answer }   answer could be string or array for multi-choice
  const type = question.type;
  if (type === 'single_choice') {
    return { isCorrect: String(userAnswer) === String(question.answer) };
  }
  if (type === 'multi_choice') {
    const ansSet = new Set(question.answer);
    const userSet = new Set(userAnswer || []);
    const isCorrect = ansSet.size === userSet.size && [...ansSet].every(a => userSet.has(a));
    return { isCorrect };
  }
  if (type === 'fill_blank' || type === 'dictation') {
    // 简单同构比较（可扩展为编辑距离/同义词/拼写容错）
    function norm(s = '') { return String(s).trim().toLowerCase(); }
    return { isCorrect: norm(userAnswer) === norm(question.answer) };
  }
  return { isCorrect: false };
}

module.exports = { gradeQuestion };