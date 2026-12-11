CREATE TABLE `players` (
 `id` TEXT PRIMARY KEY NOT NULL,
 `nickname` TEXT NOT NULL UNIQUE COLLATE NOCASE,
 `salt` TEXT NOT NULL,
 `pin_hash` TEXT NOT NULL,
 `state_json` TEXT NOT NULL,
 `created_at` INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE `sessions` (
 `token_hash` TEXT PRIMARY KEY NOT NULL,
 `player_id` TEXT NOT NULL,
 `expires_at` INTEGER NOT NULL
);
--> statement-breakpoint
CREATE TABLE `auth_attempts` (
 `key` TEXT PRIMARY KEY NOT NULL,
 `failures` INTEGER NOT NULL DEFAULT 0,
 `blocked_until` INTEGER NOT NULL DEFAULT 0
);
--> statement-breakpoint
CREATE TABLE `quest_rewards` (
 `player_id` TEXT NOT NULL,
 `zone` INTEGER NOT NULL,
 PRIMARY KEY (`player_id`, `zone`)
);
--> statement-breakpoint
CREATE TABLE `messages` (
 `id` INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
 `player_id` TEXT NOT NULL,
 `zone` INTEGER NOT NULL,
 `body` TEXT NOT NULL,
 `created_at` INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX `messages_zone_id` ON `messages` (`zone`, `id`);
--> statement-breakpoint
CREATE TABLE `presence` (
 `player_id` TEXT PRIMARY KEY NOT NULL,
 `zone` INTEGER NOT NULL,
 `x` INTEGER NOT NULL,
 `seen_at` INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX `presence_zone_time` ON `presence` (`zone`, `seen_at`);
--> statement-breakpoint
CREATE TABLE `friends` (
 `from_id` TEXT NOT NULL,
 `to_id` TEXT NOT NULL,
 `status` TEXT NOT NULL,
 `created_at` INTEGER NOT NULL,
 PRIMARY KEY (`from_id`, `to_id`)
);
--> statement-breakpoint
CREATE INDEX `friends_to_status` ON `friends` (`to_id`, `status`);
--> statement-breakpoint
CREATE TABLE `help_posts` (
 `id` INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
 `player_id` TEXT NOT NULL,
 `zone` INTEGER NOT NULL,
 `body` TEXT NOT NULL,
 `created_at` INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX `help_posts_zone_id` ON `help_posts` (`zone`, `id`);
--> statement-breakpoint
CREATE TABLE `help_replies` (
 `id` INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
 `post_id` INTEGER NOT NULL,
 `player_id` TEXT NOT NULL,
 `body` TEXT NOT NULL,
 `created_at` INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX `help_replies_post_id` ON `help_replies` (`post_id`, `id`);
