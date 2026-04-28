import "dotenv/config";
import crypto from "crypto";

const ENCRYPTION_KEY_BASE64 = process.env.ENCRYPTION_KEY;
if (!ENCRYPTION_KEY_BASE64) {
  throw new Error("Missing ENCRYPTION_KEY in environment");
}
const ENCRYPTION_KEY = Buffer.from(ENCRYPTION_KEY_BASE64, "base64");
const ALGORITHM = "aes-256-gcm";

export function encrypt(text: string) {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv(ALGORITHM, ENCRYPTION_KEY, iv);
  const encrypted = Buffer.concat([
    cipher.update(text, "utf8"),
    cipher.final(),
  ]);
  const authTag = cipher.getAuthTag();
  return {
    encrypted: encrypted.toString("base64"),
    iv: iv.toString("base64"),
    authTag: authTag.toString("base64"),
  };
}

export function decrypt(
  encryptedBase64: string,
  ivBase64: string,
  authTagBase64: string,
) {
  const iv = Buffer.from(ivBase64, "base64");
  const authTag = Buffer.from(authTagBase64, "base64");
  const encrypted = Buffer.from(encryptedBase64, "base64");
  const decipher = crypto.createDecipheriv(ALGORITHM, ENCRYPTION_KEY, iv);
  decipher.setAuthTag(authTag);
  const decrypted = Buffer.concat([
    decipher.update(encrypted),
    decipher.final(),
  ]);
  return decrypted.toString("utf8");
}
