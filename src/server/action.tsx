import { action } from "@solidjs/router";
import { encrypt } from "~/common/crypto";

export const newPaste = action(async (formData: FormData) => {
  "use server";
  const pasteContent = formData.get("pasteContent") as string;
  const pasteExpiry = formData.get("pasteExpiry");
  const burnAfterRead = formData.get("burnAfterRead");

  if (!pasteContent) {
    throw new Error("paste content required");
  }

  let expiresAt: Date | null = null;
  const now = new Date();
  switch (pasteExpiry) {
    case "1day":
      expiresAt = new Date(now.setDate(now.getDate() + 1));
      break;
    case "1week":
      expiresAt = new Date(now.setDate(now.getDate() + 7));
      break;
    case "1month":
      expiresAt = new Date(now.setMonth(now.getMonth() + 1));
      break;
    case "never":
      expiresAt = null;
      break;
    default:
      expiresAt = null;
  }

  const { encrypted, iv, authTag } = encrypt(pasteContent);

  console.log(encrypted);
  console.log(expiresAt);
}, "newPaste");
