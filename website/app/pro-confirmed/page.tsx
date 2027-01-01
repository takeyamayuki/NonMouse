import Link from "next/link";
export const metadata = {
  title: "NonMouse Pro launch notifications",
  robots: { index: false, follow: false },
};
export default function Confirmed() {
  return (
    <main className="mx-auto max-w-xl px-6 py-24">
      <h1 className="text-3xl font-bold">Thanks for confirming your email.</h1>
      <p className="my-6">
        We’ll notify you if NonMouse Pro launches. No order has been placed.
      </p>
      <Link className="underline" href="/#pro">
        Back to NonMouse
      </Link>
    </main>
  );
}