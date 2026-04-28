import { action, redirect } from "@solidjs/router";
import { encrypt } from "~/common/crypto";
import { db } from "~/db/index";
import { pastes } from "~/db/schema";
import { customAlphabet } from "nanoid";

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
