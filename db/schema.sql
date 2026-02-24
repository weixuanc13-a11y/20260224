-- 简要 ER 级别建表示例（可在 Postgres/MySQL 上调整）
CREATE TABLE users (
  id BIGSERIAL PRIMARY KEY,
  username VARCHAR(100) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL, -- student / teacher / admin
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE words (
  id BIGSERIAL PRIMARY KEY,
  word VARCHAR(200) NOT NULL,
  phonetics VARCHAR(200),
  audio_url TEXT,
  meaning TEXT,
  difficulty VARCHAR(20),
  tags TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE listening_tests (
  id BIGSERIAL PRIMARY KEY,
  title VARCHAR(255),
  meta JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE listening_questions (
  id BIGSERIAL PRIMARY KEY,
  test_id BIGINT REFERENCES listening_tests(id),
  position INT,
  type VARCHAR(50), -- single_choice, multi_choice, fill_blank, dictation
  content JSONB, -- { audio_segment, stem, options }
  answer JSONB,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE listening_attempts (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT REFERENCES users(id),
  test_id BIGINT REFERENCES listening_tests(id),
  score INT,
  correct_count INT,
  started_at TIMESTAMP,
  finished_at TIMESTAMP
);

CREATE TABLE listening_answers (
  id BIGSERIAL PRIMARY KEY,
  attempt_id BIGINT REFERENCES listening_attempts(id),
  question_id BIGINT REFERENCES listening_questions(id),
  user_answer TEXT,
  is_correct BOOLEAN,
  correct_answer TEXT
);

CREATE TABLE homework_submissions (
  id BIGSERIAL PRIMARY KEY,
  homework_id BIGINT,
  user_id BIGINT REFERENCES users(id),
  payload JSONB, -- answers or file refs
  status VARCHAR(50), -- submitted, pending_review, reviewed
  score INT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE submission_feedback (
  id BIGSERIAL PRIMARY KEY,
  submission_id BIGINT REFERENCES homework_submissions(id),
  reviewer_id BIGINT REFERENCES users(id),
  comment TEXT,
  audio_feedback_url TEXT,
  created_at TIMESTAMP DEFAULT NOW()
);