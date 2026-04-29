CREATE TABLE `pastes` (
	`id` text PRIMARY KEY NOT NULL,
	`encrypted_content` text NOT NULL,
	`iv` text NOT NULL,
	`auth_tag` text NOT NULL,
	`burn_after_read` integer DEFAULT false NOT NULL,
	`expires_at` integer,
	`deleted_at` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
