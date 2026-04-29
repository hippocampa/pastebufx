import { createClient } from "@libsql/client";

const dbUrl = process.env.DB_FILE_NAME || "file:/app/data/local.db";
const client = createClient({ url: dbUrl });

await client.execute(`
  CREATE TABLE IF NOT EXISTS \`pastes\` (
    \`id\` text PRIMARY KEY NOT NULL,
    \`encrypted_content\` text NOT NULL,
    \`iv\` text NOT NULL,
    \`auth_tag\` text NOT NULL,
    \`burn_after_read\` integer DEFAULT false NOT NULL,
    \`expires_at\` integer,
    \`deleted_at\` integer,
    \`created_at\` integer NOT NULL,
    \`updated_at\` integer NOT NULL
  )
`);

console.log("[migrate] Done.");
await client.close();
