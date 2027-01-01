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
  const brevo = process.env.PRO_WAITLIST_PROVIDER === "brevo";
  const token = brevo
    ? process.env.BREVO_API_KEY
    : process.env.BLOB_READ_WRITE_TOKEN;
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
    if (brevo) {
      const list = Number(process.env.BREVO_PRO_LIST_ID);
      const templateId = Number(process.env.BREVO_PRO_TEMPLATE_ID);
      if (![list, templateId].every((n) => Number.isSafeInteger(n) && n > 0))
        return fail(503);
      const response = await fetch(
        "https://api.brevo.com/v3/contacts/doubleOptinConfirmation",
        {
          method: "POST",
          redirect: "error",
          signal: AbortSignal.timeout(8000),
          headers: {
            "api-key": token,
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            email,
            includeListIds: [list],
            templateId,
            attributes: {
              NM_FEATURE: feature,
              NM_INTENT: intent,
              NM_PRICE_USD: proPrice,
            },
            redirectionUrl: "https://nonmouse.com/pro-confirmed",
          }),
        },
      );
      if (!response.ok) return fail(response.status === 429 ? 429 : 502);
      return Response.json({ ok: true, pending: true });
    }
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
