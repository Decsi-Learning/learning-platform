CREATE TABLE IF NOT EXISTS practice_completions (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  study_day TEXT NOT NULL,
  exercise TEXT NOT NULL,
  PRIMARY KEY (user_id, study_day, exercise)
);
CREATE INDEX IF NOT EXISTS practice_week_idx ON practice_completions(study_day, user_id);

CREATE TABLE IF NOT EXISTS practice_ranking_members (
  user_id INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE
);
