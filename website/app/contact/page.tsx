import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact and Support | NonMouse",
  description: "Contact NonMouse for product support, purchase questions, refunds, privacy requests, and legal disclosure requests.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "https://nonmouse.com/contact",
    title: "Contact and Support | NonMouse",
    description: "Contact NonMouse for product support, purchase questions, refunds, privacy requests, and legal disclosure requests.",
  },
};

export default function Contact() {
  return (
    <div className="min-h-screen bg-background py-24">
      <div className="container px-4 mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Contact</h1>
        <p className="text-muted-foreground mb-8">Last updated: 2026-08-20</p>
        <div className="prose prose-lg max-w-none">
          <p className="mb-4">For NonMouse support, purchase questions, refunds, legal disclosure requests, or privacy requests, contact:</p>
          <p className="mb-8">Email: <a className="underline" href="mailto:bamboo.develop@gmail.com">bamboo.develop@gmail.com</a></p>
          <p className="mb-8">We usually reply within 3 business days.</p>
        </div>
      </div>
    </div>
  );
}
