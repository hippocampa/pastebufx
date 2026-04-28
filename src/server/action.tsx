import { action, redirect } from "@solidjs/router";
import { and, desc, eq, gt, isNull, or } from "drizzle-orm";
import { customAlphabet } from "nanoid";
import { encrypt, decrypt } from "~/common/crypto";
import { db } from "~/db";
import { pastes } from "~/db/schema";

const nanoid = customAlphabet("abcdefghijklmnopqrstuvwxyz0123456789", 10);

export const newPaste = action(async (formData: FormData) => {
  "use server";

  const pasteContent = formData.get("pasteContent") as string;
  const pasteExpiry = formData.get("pasteExpiry") as string;
  const burnAfterReadRaw = formData.get("burnAfterRead");

  if (!pasteContent) {
    throw new Error("Paste content required");
  }

  let expiresAtMs: number | null = null;
  const now = new Date();
  switch (pasteExpiry) {
    case "1day":
      expiresAtMs = new Date(now.setDate(now.getDate() + 1)).getTime();
      break;
    case "1week":
      expiresAtMs = new Date(now.setDate(now.getDate() + 7)).getTime();
      break;
    case "1month":
      expiresAtMs = new Date(now.setMonth(now.getMonth() + 1)).getTime();
      break;
    case "never":
      expiresAtMs = null;
      break;
    default:
      expiresAtMs = null;
  }

  const burnAfterRead =
    burnAfterReadRaw === "true" || burnAfterReadRaw === "on";

  const { encrypted, iv, authTag } = encrypt(pasteContent);
  const id = nanoid();

  try {
    await db.insert(pastes).values({
      id,
      encryptedContent: encrypted,
      iv,
      authTag,
      burnAfterRead,
      expiresAt: expiresAtMs ? new Date(expiresAtMs) : null,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
    console.log(`Paste saved with id: ${id}`);
  } catch (err) {
    console.error("Insert failed:", err);
    throw new Error("Failed to create paste");
  }

  return redirect(`/pastes/${id}`);
}, "newPaste");

export async function getNonExpiredPastes() {
  "use server";

  const now = new Date();
  const result = await db
    .select({
      id: pastes.id,
      createdAt: pastes.createdAt,
      expiresAt: pastes.expiresAt,
      burnAfterRead: pastes.burnAfterRead,
    })
    .from(pastes)
    .where(
      and(
        isNull(pastes.deletedAt),
        or(isNull(pastes.expiresAt), gt(pastes.expiresAt, now)),
      ),
    )
    .orderBy(desc(pastes.createdAt))
    .limit(50);

  return result;
}

export async function getPasteById(id: string) {
  "use server";

  const now = new Date();
  const result = await db
    .select({
      encryptedContent: pastes.encryptedContent,
      iv: pastes.iv,
      authTag: pastes.authTag,
      burnAfterRead: pastes.burnAfterRead,
      expiresAt: pastes.expiresAt,
      createdAt: pastes.createdAt,
    })
    .from(pastes)
    .where(
      and(
        eq(pastes.id, id),
        isNull(pastes.deletedAt),
        or(isNull(pastes.expiresAt), gt(pastes.expiresAt, now)),
      ),
    )
    .limit(1);

  if (result.length === 0) {
    throw new Error("Paste not found or expired");
  }

  const paste = result[0];

  const content = decrypt(paste.encryptedContent, paste.iv, paste.authTag);

  if (paste.burnAfterRead) {
    await db.delete(pastes).where(eq(pastes.id, id));
  }

  return {
    content,
    createdAt: paste.createdAt,
    expiresAt: paste.expiresAt,
    burnAfterRead: paste.burnAfterRead,
  };
}
