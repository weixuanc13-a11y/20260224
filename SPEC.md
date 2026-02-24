# SPEC: 雅思备考网站（学生/老师/管理员）

## 概要
本文档为 weixuanc13-a11y/20260224 仓库的功能规格草案（简要），包含：用户故事、关键 API、数据库表建议、页面/交互流程概览，以及测试要点。代码示例另列在交付材料中。

## 关键用户故事（摘要）
- 学生端：听力/口语/阅读/写作模块，作业提交与成绩查看。
- 老师端：学生管理、作业/作文批改、考试管理与报告导出。
- 管理员端：题库管理、用户与权限管理、数据报表、首页插图/轮播管理。

## API 摘要（示例）
- GET /api/v1/listening/word-practice?level={level}&count={n}
- POST /api/v1/listening/word-practice/submit
- POST /api/v1/speaking/submit (multipart/form-data)
- GET /api/v1/homework?role=student

详情与示例实现见仓库内的代码示例或在需求文档中内嵌的代码片段。

## 数据库（重要表）
建议包含表：users, words, listening_tests, listening_questions, listening_attempts, listening_answers, homework_submissions, submissions_feedback。

## 页面与交互（简要）
- 首页：学生登录后展示四大模块入口（听/说/读/写）与成绩报告入口。
- 模块页：题目区 + 答题区 + 提交与成绩/反馈展示。
- 老师端：作业列表 → 批改页面（文字/语音反馈）→ 导出报告。

## 测试要点
- 单元：判分逻辑、题库导入、权限控制。
- E2E：学生提交作业流程、老师批改回传反馈、成绩展示。

## 下一步
- 若确认，本文件可作为仓库根目录下的 SPEC.md 正式提交并关联现有 issue。仓库内也可新增 API 文档和 DB migration 文件。

---

(自动生成的示例代码与更详细文档已在本次聊天中提供。)