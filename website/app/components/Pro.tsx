"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, ArrowRight } from "lucide-react";
import { trackAnalyticsEvent as track } from "@/lib/analytics";
import { ideas, proPrice, desk, controls } from "@/lib/pro";

const field =
  "mt-2 block w-full min-w-0 rounded-lg border bg-white p-3 text-base text-black";
const action =
  "flex items-center justify-center gap-2 rounded-xl px-4 py-3 font-medium transition disabled:opacity-60";
function Benefits({ items }: { items: string[] }) {
  return (
    <ul className="my-6 space-y-3 text-sm">
      {items.map((t) => (
        <li key={t} className="flex gap-3">
          <Check aria-hidden size={17} className="shrink-0" />
          {t}
        </li>
      ))}
    </ul>
  );
}
const included = [
  "Move the cursor with your webcam",
  "Click with hand gestures",
  "Toggle control with a global hotkey",
  "Access the Python source on GitHub",
];
export function Pro() {
  const price = useRef<HTMLHeadingElement>(null);
  const [open, setOpen] = useState(false);
  const [state, setState] = useState("ready");
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([row]) => {
        if (row.isIntersecting) {
          track("pro_plan_view", { price_usd: proPrice });
          observer.disconnect();
        }
      },
      { threshold: 0.8, rootMargin: "-80px 0px 0px" },
    );
    if (price.current) observer.observe(price.current);
    return () => observer.disconnect();
  }, []);
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === "saving") return;
    const data = Object.fromEntries(new FormData(e.currentTarget));
    setState("saving");
    try {
      const res = await fetch("/api/pro", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, priceUSD: proPrice }),
      });
      if (!res.ok) throw Error();
      const result = await res.json();
      if (!result.ok) throw Error();
      if (result.pending) {
        setState("pending");
        track("pro_confirmation_requested", {
          price_usd: proPrice,
          feature: String(data.feature),
          intent: String(data.intent),
        });
        return;
      }
      setState("done");
      if (result.created) {
        track("pro_waitlist_signup", {
          feature: String(data.feature),
          intent: String(data.intent),
          price_usd: proPrice,
        });
        if (data.intent === "yes")
          track("pro_purchase_intent", { price_usd: proPrice });
      }
    } catch {
      setState("error");
    }
  }
  return (
    <section
      id="pro"
      className="scroll-mt-20 bg-zinc-50 px-4 py-16 text-zinc-950 md:py-24"
    >
      <div className="mx-auto max-w-4xl">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">
          Turn your desk into a trackpad
        </h2>
        <p className="mx-auto mb-9 mt-3 max-w-xl text-center text-zinc-600">
          Tap your desk to click. Slide your finger to drag. Lift it to drop.
          Would you pay ${proPrice} for that experience on your Mac?
        </p>
        <div className="grid gap-5 md:grid-cols-2">
          <div className="flex flex-col rounded-3xl border bg-white p-6 sm:p-8">
            <h3 className="text-xl font-semibold">NonMouse Free</h3>
            <p className="my-4 text-4xl font-bold">$0</p>
            <p className="text-sm text-zinc-600">
              Open-source Python app · Windows and macOS
            </p>
            <Benefits items={included} />
            <a
              className={action + " border hover:bg-zinc-100"}
              href="#download"
            >
              Download free
            </a>
          </div>
          <div className="min-w-0 rounded-3xl bg-zinc-950 p-6 text-white sm:p-8">
            <h3 className="flex flex-wrap items-center justify-between gap-2 text-xl font-semibold">
              NonMouse Pro for Mac
              <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium">
                Not yet available
              </span>
            </h3>
            <p ref={price} className="my-4 text-5xl font-bold">
              ${proPrice}{" "}
              <span className="text-sm font-normal text-zinc-300">
                USD · proposed one-time price
              </span>
            </p>
            <p className="text-sm leading-6 text-zinc-200">
              We’re planning a complete rewrite in Swift for macOS, designed to
              make the cursor follow your fingertips more smoothly and
              precisely.
            </p>
            <p className="mt-5 text-sm font-semibold">
              Planned desk and cursor controls
            </p>
            <Benefits items={Object.values(desk)} />
            <p className="border-t border-white/20 pt-5 text-sm font-semibold">
              More options under consideration
            </p>
            <Benefits items={Object.values(controls)} />
            <button
              type="button"
              aria-expanded={open}
              aria-controls="pro-form"
              className={
                action + " w-full bg-white text-black hover:bg-zinc-200"
              }
              onClick={() => {
                if (!open) track("pro_cta_click", { price_usd: proPrice });
                setOpen(!open);
                if (!open)
                  requestAnimationFrame(() =>
                    document
                      .getElementById("pro-form")
                      ?.scrollIntoView({ block: "center" }),
                  );
              }}
            >
              {open ? "Close form" : `Get NonMouse Pro — $${proPrice}`}
              <ArrowRight size={17} />
            </button>
            <p className="mt-3 text-center text-xs text-zinc-300">
              Launch notification only. No charge or pre-order.
            </p>
          </div>
        </div>
        <div
          id="pro-form"
          hidden={!open}
          className="mx-auto mt-5 max-w-xl rounded-3xl border bg-white p-6"
        >
          {state === "pending" ? (
            <p role="status">
              Check your inbox and click the confirmation link to join the
              NonMouse Pro launch list. No order was placed.
            </p>
          ) : state === "done" ? (
            <p role="status">
              You’re on the list. We’ll email you if Pro launches. No order was
              placed.
            </p>
          ) : (
            <form className="space-y-5 text-sm" onSubmit={submit}>
              <h3 className="text-xl font-semibold">
                Get notified when Pro launches
              </h3>
              <input hidden tabIndex={-1} name="website" autoComplete="off" />
              <label className="block">
                Email address
                <input
                  className={field}
                  required
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  name="email"
                />
              </label>
              <label className="block">
                Which feature matters most?
                <select
                  name="feature"
                  required
                  className={field}
                  defaultValue=""
                >
                  <option value="" disabled>
                    Choose one
                  </option>
                  {Object.entries(ideas).map(([k, v]) => (
                    <option value={k} key={k}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
              <fieldset>
                <legend>
                  Would you buy Pro for a one-time payment of ${proPrice} USD?
                </legend>
                <div className="mt-2 flex flex-wrap gap-5">
                  {["Yes", "Maybe", "No"].map((t) => (
                    <label className="flex items-center gap-2 py-2" key={t}>
                      <input
                        type="radio"
                        name="intent"
                        value={t.toLowerCase()}
                        required
                      />
                      {t}
                    </label>
                  ))}
                </div>
              </fieldset>
              <p className="text-zinc-600">
                We’ll use your answers to plan Pro and email you if it launches.
                Signing up costs nothing and doesn’t place an order.{" "}
                <a className="underline" href="/privacy">
                  Privacy policy
                </a>
              </p>
              {state === "error" && (
                <p role="alert">
                  We couldn’t save your response. Please try again later.
                </p>
              )}
              <button
                className={action + " w-full bg-black text-white"}
                disabled={state === "saving"}
              >
                {state === "saving" ? "Saving…" : "Notify me at launch"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
