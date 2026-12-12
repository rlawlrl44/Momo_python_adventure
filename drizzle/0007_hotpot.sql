CREATE TABLE IF NOT EXISTS hotpot_tables (
  id INTEGER PRIMARY KEY CHECK(id BETWEEN 1 AND 6),
  revision TEXT NOT NULL DEFAULT '',
  meal TEXT NOT NULL DEFAULT '{"seats":[]}'
);
--> statement-breakpoint
INSERT OR IGNORE INTO hotpot_tables(id) VALUES(1),(2),(3),(4),(5),(6);
