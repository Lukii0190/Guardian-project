import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
const key = new TextEncoder().encode(process.env.SESSION_SECRET || "");
export async function makeMasterToken() {
  if (key.length < 32) throw new Error("SESSION_SECRET precisa ter pelo menos 32 caracteres.");
  return new SignJWT({ role: "master" }).setProtectedHeader({alg:"HS256"})
    .setIssuedAt().setExpirationTime("8h").sign(key);
}
export async function isMaster() {
  try {
    const token = cookies().get("origem_master")?.value;
    if (!token || key.length < 32) return false;
    const {payload} = await jwtVerify(token, key);
    return payload.role === "master";
  } catch { return false; }
}