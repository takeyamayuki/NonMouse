import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | NonMouse",
  description: "Terms governing use of the NonMouse website, open-source desktop software, downloadable builds, and supporter services.",
  alternates: { canonical: "/terms" },
  openGraph: {
    type: "website",
    url: "https://nonmouse.com/terms",
    title: "Terms of Service | NonMouse",
    description: "Terms governing use of the NonMouse website, open-source desktop software, downloadable builds, and supporter services.",
  },
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background py-24">
      <div className="container px-4 mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>
        <p className="text-muted-foreground mb-8">Last updated: 2026-08-09</p>

        <div className="prose prose-lg max-w-none">
          <p className="mb-4">
            These Terms of Service ("Terms") govern your use of NonMouse, the NonMouse website, downloadable builds, and any related early-access or supporter services (collectively, the "Service").
          </p>
          <p className="mb-8">
            By using NonMouse or purchasing an early-access/supporter license, you agree to these Terms.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">1. What NonMouse Is</h2>
          <p className="mb-4">
            NonMouse is a webcam-based gesture mouse application that lets you control a computer with hand movements. The core project is provided as open-source software through GitHub and related distribution channels.
          </p>
          <p className="mb-8">
            Paid early-access or supporter offerings may include convenience builds, setup guidance, early updates, or support for continued development. Purchasing a supporter license does not remove access to the open-source project.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">2. Open-Source Software</h2>
          <p className="mb-4">
            The open-source NonMouse code is governed by the license published in the NonMouse GitHub repository. If there is any conflict between these Terms and the open-source license for the code itself, the open-source license controls for use of that code.
          </p>
          <p className="mb-8">
            Downloadable packaged builds and optional supporter services may be distributed separately from the source code for convenience.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">3. User Responsibilities</h2>
          <p className="mb-4">You are responsible for:</p>
          <ul className="list-disc pl-6 mb-8">
            <li>Using NonMouse safely and appropriately in your environment</li>
            <li>Ensuring that your webcam, operating system, and permissions are configured correctly</li>
            <li>Complying with applicable laws and workplace or device-use rules</li>
            <li>Maintaining backups and avoiding use in situations where malfunction could cause harm</li>
          </ul>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">4. Payments and Supporter License</h2>
          <p className="mb-4">
            Payments for early-access or supporter licenses are processed by Buy Me a Coffee or another listed payment provider. Payment details are handled by the payment provider and are not stored by NonMouse directly.
          </p>
          <p className="mb-4">
            A supporter purchase is primarily a way to support development and receive any described convenience benefits. It is not a guarantee of a specific future feature, release date, or outcome.
          </p>
          <p className="mb-8">
            Unless otherwise stated at checkout, supporter purchases are one-time payments.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">5. Refunds</h2>
          <p className="mb-8">
            If you purchased by mistake or cannot use the paid offering, contact us within 14 days of purchase. Refunds may be provided at our discretion, subject to payment processor rules and fraud-prevention checks.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">6. No Warranty</h2>
          <p className="mb-4">
            NonMouse is provided "as is" and "as available" without warranties of any kind, whether express or implied.
          </p>
          <p className="mb-8">
            We do not guarantee that NonMouse will be error-free, uninterrupted, compatible with every device, or suitable for any particular purpose.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">7. Limitation of Liability</h2>
          <p className="mb-8">
            To the maximum extent permitted by law, we are not liable for indirect, incidental, consequential, special, or punitive damages, or for loss of data, profits, or business arising from your use of NonMouse or the Service.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">8. Changes to These Terms</h2>
          <p className="mb-8">
            We may update these Terms from time to time. The updated version will be posted on this page with a new "Last updated" date.
          </p>

          <hr className="my-8" />

          <h2 className="text-2xl font-semibold mb-4">9. Contact</h2>
          <p className="mb-4">For questions about these Terms, contact:</p>
          <p className="mb-8">Email: bamboo.develop@gmail.com</p>
        </div>
      </div>
    </div>
  );
}
