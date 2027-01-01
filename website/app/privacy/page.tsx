import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | NonMouse",
  description: "How NonMouse handles website analytics, supporter payments, contact information, and locally processed webcam input.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    url: "https://nonmouse.com/privacy",
    title: "Privacy Policy | NonMouse",
    description: "How NonMouse handles website analytics, supporter payments, contact information, and locally processed webcam input.",
  },
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background py-24">
      <div className="container px-4 mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Privacy Policy</h1>
        <p className="text-muted-foreground mb-8">Last updated: 2026-08-09</p>

        <div className="prose prose-lg max-w-none">
          <p className="mb-8">
            This Privacy Policy explains how NonMouse handles information when you use the NonMouse website, downloadable app, early-access/supporter checkout, and related services.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">1. NonMouse App and Webcam Processing</h2>
          <p className="mb-4">
            NonMouse uses your computer's webcam to detect hand gestures and control the mouse pointer.
          </p>
          <p className="mb-8">
            The NonMouse desktop app is designed to process webcam input locally on your device. We do not operate a server that receives, stores, or reviews your webcam video through the app.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">2. Information We May Collect</h2>
          <p className="mb-4">Depending on how you interact with NonMouse, we may receive:</p>
          <ul className="list-disc pl-6 mb-8">
            <li>Basic website analytics, such as page views, referrers, browser/device information, and approximate region</li>
            <li>Payment-related records provided by Buy Me a Coffee, such as name, email address, purchase amount, payment status, and transaction identifiers</li>
            <li>For the Pro waitlist, we privately store your email, preferred feature and purchase interest using Vercel for form processing and Brevo for email confirmations and launch notifications when enabled. Earlier registrations may be stored on Vercel. We use your answers to evaluate demand and contact you about Pro. Email bamboo.develop@gmail.com to leave the list or delete your response. We send feature and interest categories, not email addresses, to Google Analytics.</li>
            <li>Messages and contact information you provide when you email us or request support</li>
            <li>Public GitHub activity if you interact with the NonMouse repository</li>
          </ul>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">3. Information We Do Not Collect Through the App</h2>
          <p className="mb-4">The NonMouse desktop app does not intentionally collect or transmit:</p>
          <ul className="list-disc pl-6 mb-8">
            <li>Webcam video or images</li>
            <li>Keyboard input or typed content</li>
            <li>Files on your computer</li>
            <li>Passwords or payment card numbers</li>
          </ul>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">4. How We Use Information</h2>
          <p className="mb-4">We use the information described above to:</p>
          <ul className="list-disc pl-6 mb-8">
            <li>Operate and improve the NonMouse website and landing page</li>
            <li>Measure interest in downloads, early-access/supporter offerings, and product improvements</li>
            <li>Process payments and respond to purchase or refund requests</li>
            <li>Provide support and respond to inquiries</li>
            <li>Protect against abuse, fraud, and security issues</li>
          </ul>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">5. Analytics</h2>
          <p className="mb-8">
            The NonMouse website may use Google Analytics or similar tools to understand website traffic and usage. These tools may use cookies or similar technologies according to their own policies.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">6. Payments</h2>
          <p className="mb-8">
            Payments are processed by Buy Me a Coffee. Buy Me a Coffee may collect payment card details, billing information, tax information, and fraud-prevention signals. We do not store full payment card numbers. Buy Me a Coffee's handling of payment information is governed by Buy Me a Coffee's own privacy policy.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">7. Sharing</h2>
          <p className="mb-8">
            We do not sell personal information. We may share limited information with service providers such as Buy Me a Coffee, analytics providers, hosting providers, and tools necessary to operate the website, payments, support, and security.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">8. Data Retention</h2>
          <p className="mb-8">
            We keep information only as long as reasonably necessary for the purposes described above, including accounting, legal, support, security, and abuse-prevention needs.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">9. Your Choices</h2>
          <p className="mb-8">
            You can block or delete cookies through your browser settings. You may also contact us to request access, correction, or deletion of information we hold about you, subject to legal and security limitations.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">10. Changes to This Policy</h2>
          <p className="mb-8">
            We may update this Privacy Policy from time to time. The updated version will be posted on this page with a new "Last updated" date.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">11. Contact</h2>
          <p className="mb-4">For privacy questions or requests, contact:</p>
          <p className="mb-8">Email: bamboo.develop@gmail.com</p>
        </div>
      </div>
    </div>
  );
}