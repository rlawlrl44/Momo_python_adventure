ALTER TABLE `players` ADD COLUMN `auth_user_id` TEXT;
--> statement-breakpoint
CREATE UNIQUE INDEX `players_auth_user_id` ON `players` (`auth_user_id`);
