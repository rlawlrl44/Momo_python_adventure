CREATE TABLE `friend_messages` (
 `id` INTEGER PRIMARY KEY AUTOINCREMENT NOT NULL,
 `sender_id` TEXT NOT NULL,
 `recipient_id` TEXT NOT NULL,
 `body` TEXT NOT NULL,
 `created_at` INTEGER NOT NULL
);
--> statement-breakpoint
CREATE INDEX `friend_messages_pair_id` ON `friend_messages` (`sender_id`, `recipient_id`, `id`);
