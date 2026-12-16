import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";
import { NextResponse } from "next/server";

const COOKIE_NAME = "luxeauric_session";
const GUEST_CART_COOKIE = "luxeauric_guest_cart";

function getJwtSecret(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (secret && secret.length >= 16) {
    return new TextEncoder().encode(secret);
  }
  const fallback =
    process.env.VERCEL_PROJECT_ID ||
    process.env.VERCEL_URL ||
    "luxeauric-atelier-dev-fallback-secret-key-32ch";
  if (process.env.NODE_ENV === "production") {
    console.warn("[auth] AUTH_SECRET is not set; using ephemeral deployment key. Set AUTH_SECRET in Vercel env vars.");
  }
  return new TextEncoder().encode(fallback.padEnd(32, "_luxeauric_atelier"));
}

export interface SessionPayload {
  userId: string;
  email: string;
  role: string;
  name: string;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export async function createSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("14d")
    .sign(getJwtSecret());
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (!payload.userId || !payload.email || !payload.role) return null;
    return {
      userId: String(payload.userId),
      email: String(payload.email),
      role: String(payload.role),
      name: String(payload.name || ""),
    };
  } catch {
    return null;
  }
}

function shouldUseSecureCookie(): boolean {
  return Boolean(
    process.env.VERCEL || process.env.NEXT_PUBLIC_SITE_URL?.startsWith("https://")
  );
}

export function setSessionCookie(response: NextResponse, token: string): void {
  response.cookies.set(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: shouldUseSecureCookie(),
    path: "/",
    maxAge: 60 * 60 * 24 * 14,
  });
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set(COOKIE_NAME, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: shouldUseSecureCookie(),
    path: "/",
    maxAge: 0,
  });
}

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function getCurrentUser() {
  const session = await getSession();
  if (!session) return null;
  const user = await prisma.user.findUnique({
    where: { id: session.userId },
    select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      role: true,
      avatar: true,
      createdAt: true,
    },
  });
  return user;
}

export async function requireAuth() {
  const user = await getCurrentUser();
  if (!user) {
    return { user: null, error: NextResponse.json({ error: "Authentication required" }, { status: 401 }) };
  }
  return { user, error: null };
}

export async function requireAdmin() {
  const user = await getCurrentUser();
  if (!user) {
    return { user: null, error: NextResponse.json({ error: "Authentication required" }, { status: 401 }) };
  }
  if (user.role !== "ADMIN") {
    return { user: null, error: NextResponse.json({ error: "Administrator access required" }, { status: 403 }) };
  }
  return { user, error: null };
}

export async function getGuestSessionId(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(GUEST_CART_COOKIE)?.value ?? null;
}

export function setGuestSessionCookie(response: NextResponse, sessionId: string): void {
  response.cookies.set(GUEST_CART_COOKIE, sessionId, {
    httpOnly: true,
    sameSite: "lax",
    secure: shouldUseSecureCookie(),
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
}
