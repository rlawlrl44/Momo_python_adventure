CREATE TABLE momo_events(
 id INTEGER PRIMARY KEY AUTOINCREMENT, actor TEXT NOT NULL, ts INTEGER NOT NULL,
 version TEXT NOT NULL, kind TEXT NOT NULL, zone INTEGER, subject TEXT, detail TEXT,
 quantity INTEGER, delta INTEGER NOT NULL DEFAULT 0, balance INTEGER, duration_ms INTEGER,
 score INTEGER, dedup TEXT, UNIQUE(actor,dedup)
);
--> statement-breakpoint
CREATE INDEX momo_range ON momo_events(ts);
--> statement-breakpoint
CREATE INDEX momo_recent ON momo_events(actor,kind,ts);
