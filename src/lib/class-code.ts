import { randomBytes, randomInt, scrypt as scryptCallback, timingSafeEqual } from "node:crypto";

function deriveKey(value: string, salt: Buffer) {
  return new Promise<Buffer>((resolve, reject) => {
    scryptCallback(value, salt, 64, (error, key) => {
      if (error) reject(error);
      else resolve(Buffer.from(key));
    });
  });
}

export function generateClassCode() {
  return randomInt(10_000_000, 100_000_000).toString();
}

export async function hashClassCode(code: string) {
  const salt = randomBytes(16);
  const key = await deriveKey(code, salt);
  return `scrypt:${salt.toString("hex")}:${key.toString("hex")}`;
}

export async function verifyClassCode(code: string, encoded: string) {
  if (!/^\d{8}$/.test(code)) return false;
  const parts = encoded.split(":");
  if (parts.length !== 3 || parts[0] !== "scrypt" || !/^[a-f0-9]{32}$/.test(parts[1])) {
    return false;
  }
  if (!/^[a-f0-9]{128}$/.test(parts[2])) return false;

  const actual = await deriveKey(code, Buffer.from(parts[1], "hex"));
  const expected = Buffer.from(parts[2], "hex");
  return timingSafeEqual(actual, expected);
}
