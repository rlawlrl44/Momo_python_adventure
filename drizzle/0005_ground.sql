CREATE TABLE ground_items(id TEXT PRIMARY KEY, owner TEXT NOT NULL, zone INTEGER NOT NULL, x INTEGER NOT NULL, item TEXT NOT NULL, expires INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX ground_zone ON ground_items(zone,expires);
