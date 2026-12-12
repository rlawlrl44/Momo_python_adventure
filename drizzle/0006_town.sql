CREATE TABLE founder (id INTEGER PRIMARY KEY CHECK(id=1), player TEXT UNIQUE NOT NULL, won INTEGER NOT NULL, design TEXT, salt TEXT, lock_hash TEXT, gifted INTEGER NOT NULL DEFAULT 0);
--> statement-breakpoint
CREATE TABLE door_attempts(player TEXT PRIMARY KEY, tries INTEGER NOT NULL, until_ms INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE event_scores(game INTEGER NOT NULL, player TEXT NOT NULL, score INTEGER NOT NULL, achieved INTEGER NOT NULL, PRIMARY KEY(game,player));
--> statement-breakpoint
CREATE INDEX best_events ON event_scores(game,score,achieved);
--> statement-breakpoint
CREATE TABLE event_runs(player TEXT PRIMARY KEY, game INTEGER NOT NULL, token TEXT NOT NULL, started INTEGER NOT NULL);
--> statement-breakpoint
CREATE TABLE story_proofs(player TEXT NOT NULL, zone INTEGER NOT NULL, PRIMARY KEY(player,zone));
--> statement-breakpoint
INSERT INTO story_proofs SELECT player_id,zone FROM quest_rewards WHERE zone BETWEEN 0 AND 47;
