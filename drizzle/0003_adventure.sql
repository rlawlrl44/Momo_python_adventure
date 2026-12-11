CREATE TABLE `monster_drops` (`player_id` TEXT NOT NULL, `zone` INTEGER NOT NULL, `foe` INTEGER NOT NULL, `item_id` TEXT NOT NULL, PRIMARY KEY (`player_id`,`zone`,`foe`));
--> statement-breakpoint
CREATE TABLE `omok_games` (`id` INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL, `p1` TEXT NOT NULL, `p2` TEXT, `board` TEXT NOT NULL, `turn` TEXT NOT NULL, `winner` TEXT, `updated_at` INTEGER NOT NULL);
--> statement-breakpoint
CREATE INDEX `omok_games_p1` ON `omok_games` (`p1`,`updated_at`);
--> statement-breakpoint
CREATE INDEX `omok_games_p2` ON `omok_games` (`p2`,`updated_at`);
