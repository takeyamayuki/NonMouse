import { put } from "@vercel/blob";
import { createHmac } from "node:crypto";
import { z } from "zod";
import { ideas, proPrice } from "@/lib/pro";

const schema = z
  .object({
    priceUSD: z.literal(proPrice),
    email: z.string().trim().max(254).email().toLowerCase(),
    feature: z.string().refine((v) => Object.hasOwn(ideas, v)),
    intent: z.enum(["yes", "maybe", "no"]),
    website: z.literal("").optional(),
  })
  .strict();
const limits = new Map<string, number>();
export async function POST(req: Request) {
  const fail = (status: number) => Response.json({ ok: false }, { status });
  if (req.headers.get("origin") !== new URL(req.url).origin) return fail(403);
  if (req.headers.get("content-type") !== "application/json") return fail(415);
  if (!(
    Number(req.headers.get("content-length")) > 0 &&
    Number(req.headers.get("content-length")) <= 2048
  ))
    return fail(413);
  const raw = await req.json().catch(() => null);
  if (raw?.website) return Response.json({ ok: true, created: false });
  const result = schema.safeParse(raw);
  if (!result.success) return fail(400);
  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) return fail(503);
  const key = (s: string) =>
    createHmac("sha256", token).update(s).digest("hex");
  const minute = Math.floor(Date.now() / 60000);
  const ip = key(
    `${minute}:${req.headers.get("x-vercel-forwarded-for") || "local"}`,
  );
  if (limits.size > 5000) limits.clear();
  const count = (limits.get(ip) || 0) + 1;
  limits.set(ip, count);
  if (count > 8) return fail(429);
  const { email, feature, intent } = result.data;
  try {
    await put(
      `pro${proPrice}/${key(email)}.json`,
      JSON.stringify({
        email,
        feature,
        intent,
        priceUSD: proPrice,
        createdAt: new Date().toISOString(),
      }),
      {
        access: "private",
        token,
        addRandomSuffix: false,
        allowOverwrite: false,
        contentType: "application/json",
      },
    );
    return Response.json({ ok: true, created: true });
  } catch (e) {
    if (e instanceof Error && /already exists/i.test(e.message))
      return Response.json({ ok: true, created: false });
    return fail(502);
  }
}
