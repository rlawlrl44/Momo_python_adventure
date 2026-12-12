ALTER TABLE presence ADD COLUMN appearance TEXT;
--> statement-breakpoint
CREATE INDEX presence_active_time ON presence(seen_at);
--> statement-breakpoint
CREATE INDEX messages_sender_latest ON messages(player_id,id);
