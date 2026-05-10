CREATE TABLE `products` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`canonical_name` text NOT NULL,
	`aliases` text DEFAULT '[]' NOT NULL
);
--> statement-breakpoint
CREATE TABLE `cases` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`title` text NOT NULL,
	`summary` text NOT NULL,
	`jurisdiction` text,
	`source_url` text NOT NULL,
	`last_reviewed` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `product_case` (
	`product_id` integer NOT NULL,
	`case_id` integer NOT NULL,
	`match_type` text NOT NULL,
	PRIMARY KEY(`product_id`, `case_id`),
	FOREIGN KEY (`product_id`) REFERENCES `products`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`case_id`) REFERENCES `cases`(`id`) ON UPDATE no action ON DELETE cascade
);
