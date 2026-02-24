// Jest 单元测试示例
const { gradeQuestion } = require('../backend/grader');

test('单选判分正确', () => {
  const q = { type: 'single_choice', answer: 'B' };
  expect(gradeQuestion(q, 'B').isCorrect).toBe(true);
  expect(gradeQuestion(q, 'A').isCorrect).toBe(false);
});


test('填空容错比较', () => {
  const q = { type: 'dictation', answer: 'Hello' };
  expect(gradeQuestion(q, 'hello ').isCorrect).toBe(true);
});