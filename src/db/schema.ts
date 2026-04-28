import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

export const pastes = sqliteTable("pastes", {
  id: text("id").primaryKey(),
  encryptedContent: text("encrypted_content").notNull(),
  iv: text("iv").notNull(),
  authTag: text("auth_tag").notNull(),
  burnAfterRead: integer("burn_after_read", { mode: "boolean" })
    .default(false)
    .notNull(),
  expiresAt: integer("expires_at", { mode: "timestamp" }), // null = never
  deletedAt: integer("deleted_at", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp" }).notNull(),
});
