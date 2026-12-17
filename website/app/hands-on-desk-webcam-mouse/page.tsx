import type { Metadata } from "next";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { GuideDownloadButtons } from "./GuideDownloadButtons";

const pageUrl = "https://nonmouse.com/hands-on-desk-webcam-mouse";
const pageTitle = "Webcam mouse with hands on the desk | NonMouse";
const pageDescription =
  "Use NonMouse to move the pointer with a webcam while your hands stay on the desk. On Windows and macOS, hold Alt or Command to control the cursor, then release it to keep typing.";

const guideQuestions = [
  {
    id: "typing",
    question: "Can I keep typing while NonMouse is running?",
    answer:
      "Yes. On Windows and macOS, NonMouse moves the pointer only while you hold Alt on Windows or Command on macOS. Release the key and the cursor stops following your hand, so you can keep typing. The hotkey also works when the NonMouse window is inactive. On Linux the hotkey is disabled, and the pointer follows the hand whenever it is detected.",
  },
  {
    id: "camera-placement",
    question: "Where should I put the webcam if my hands stay on the desk?",
    answer:
      "Point the webcam down at your hand from above, then choose Above in the setup window. NonMouse also supports a normal webcam aimed at you, including a laptop camera, and a camera behind you aimed at the display. Use a bright light, keep your hand straight toward the camera, and lower the sensitivity if the cursor shakes.",
  },
  {
    id: "which-download",
    question: "Which file do I download for Windows or macOS?",
    answer:
      "Choose the Windows or macOS download on the NonMouse download page. Those buttons open the matching zip from the latest GitHub release. The current macOS file is the Apple Silicon build, and the Windows file is the x86_64 zip. The Linux button opens the PyPI install notes instead of a Linux executable.",
  },
  {
    id: "hand-movements",
    question: "Which hand movements control the mouse?",
    answer:
      "While Alt or Command is held, the tip of your index finger moves the cursor. Touch your index fingertip to your middle fingertip to stop it. Touch your thumb tip to the second joint of your index finger for a left click, and separate them to release. Repeat that left click within 0.5 seconds for a double click. Hold the left-click shape for 1.5 seconds without moving the cursor for a right click. Fold your index finger to scroll.",
  },
] as const;

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/hands-on-desk-webcam-mouse",
    languages: {
      en: pageUrl,
      "x-default": pageUrl,
    },
  },
  openGraph: {
    type: "article",
    url: pageUrl,
    siteName: "NonMouse",
    title: pageTitle,
    description: pageDescription,
    images: ["https://i.gyazo.com/098d853fe184b677b10a9c0e7716484a.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["https://i.gyazo.com/098d853fe184b677b10a9c0e7716484a.png"],
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "@id": `${pageUrl}#article`,
      headline: "How do I use a webcam as a mouse while my hands stay on the desk?",
      description: pageDescription,
      inLanguage: "en",
      datePublished: "2026-12-17",
      dateModified: "2026-12-17",
      mainEntityOfPage: pageUrl,
      author: {
        "@type": "Person",
        name: "Yuki Takeyama",
        url: "https://github.com/takeyamayuki",
      },
      about: {
        "@type": "SoftwareApplication",
        name: "NonMouse",
        applicationCategory: "UtilitiesApplication",
        operatingSystem: ["Windows", "macOS"],
        url: "https://nonmouse.com/",
        downloadUrl: "https://github.com/takeyamayuki/NonMouse/releases/latest",
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: guideQuestions.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: {
          "@type": "Answer",
          text: answer,
        },
      })),
    },
  ],
};

export default function HandsOnDeskWebcamMousePage() {
  return (
    <main>
      <Header />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <article className="bg-background px-4 pb-20 pt-28">
        <div className="mx-auto max-w-3xl break-words">
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">
            How do I use a webcam as a mouse while my hands stay on the desk?
          </h1>
          <p className="mt-6 text-lg leading-8 text-muted-foreground">
            NonMouse uses a normal webcam to move the mouse while your hands stay on the desk. On Windows and macOS the pointer moves only while you hold a global hotkey, Alt on Windows or Command on macOS, and it stays still when you let go, so you can keep typing. Download the Windows or macOS build, place the camera above your hand, and select that placement before you continue.
          </p>
          <p className="mt-4 leading-7 text-muted-foreground">
            The desktop app is designed to process the webcam on your computer. NonMouse does not operate a server that receives that video. See the{" "}
            <a className="font-semibold text-foreground underline underline-offset-4" href="/privacy">
              privacy policy
            </a>
            .
          </p>

          {guideQuestions.map((item) => (
            <section key={item.id} id={item.id} className="mt-12 scroll-mt-24">
              <h2 className="text-2xl font-semibold leading-snug">{item.question}</h2>
              <p className="mt-4 text-lg leading-8">{item.answer}</p>
              {item.id === "typing" ? (
                <p className="mt-4 leading-7 text-muted-foreground">
                  When the key is not held, the NonMouse window shows Push Alt on Windows or Push Command on macOS. Hold the key only for the moment you want the pointer to follow your hand.
                </p>
              ) : null}
              {item.id === "camera-placement" ? (
                <ol className="mt-4 list-decimal space-y-3 pl-5 leading-7">
                  <li>Choose Normal for a webcam aimed at you, including a laptop camera.</li>
                  <li>Choose Above when the camera is over your hand and points down. This is the placement for keeping your hands on the desk.</li>
                  <li>Choose Behind when the camera is behind you and points at the display.</li>
                  <li>If more than one camera is connected, try the devices from the smallest number.</li>
                  <li>Lower Sensitivity if the cursor shakes, then click continue. The camera image appears after that.</li>
                </ol>
              ) : null}
              {item.id === "which-download" ? (
                <>
                  <ol className="mt-4 list-decimal space-y-3 pl-5 leading-7">
                    <li>
                      Open the{" "}
                      <a className="font-semibold underline underline-offset-4" href="https://nonmouse.com/#download-windows">
                        Windows download
                      </a>{" "}
                      or the{" "}
                      <a className="font-semibold underline underline-offset-4" href="https://nonmouse.com/#download-macos">
                        macOS download
                      </a>
                      .
                    </li>
                    <li>
                      Unzip it and run the executable. The{" "}
                      <a
                        className="font-semibold underline underline-offset-4"
                        href="https://github.com/takeyamayuki/NonMouse/wiki/How-to-run-a--NonMouse-executable-file-in-each-OS#%E6%97%A5%E6%9C%AC%E8%AA%9E"
                      >
                        project wiki
                      </a>{" "}
                      documents how to start the file on each system.
                    </li>
                    <li>
                      Or install from PyPI with <code className="break-all">pip install nonmouse</code>. On Windows run{" "}
                      <code>nonmouse</code>. On macOS the documented command is <code className="break-all">sudo nonmouse</code>.
                    </li>
                    <li>Select the camera, How to place, and sensitivity, then continue.</li>
                  </ol>
                  <p className="mt-4 leading-7 text-muted-foreground">
                    If installing MediaPipe from PyPI fails, use the MediaPipe install notes linked from the project README. Executable downloads remain the Windows and macOS zips on{" "}
                    <a className="font-semibold text-foreground underline underline-offset-4" href="https://nonmouse.com/#download">
                      the download page
                    </a>
                    .
                  </p>
                </>
              ) : null}
              {item.id === "hand-movements" ? (
                <ul className="mt-4 list-disc space-y-3 pl-5 leading-7">
                  <li>Move: the index fingertip moves the cursor, and a blue circle appears there.</li>
                  <li>Stop: touch the index fingertip to the middle fingertip. The blue circle disappears.</li>
                  <li>Left click: touch the thumb tip to the second joint of the index finger. A yellow circle appears. Separate the fingers to release the button.</li>
                  <li>Double click: make that left click twice within 0.5 seconds.</li>
                  <li>Right click: hold the left-click shape for 1.5 seconds without moving the cursor. A red circle appears.</li>
                  <li>Scroll: fold the index finger. A black circle appears.</li>
                </ul>
              ) : null}
            </section>
          ))}

          <div className="mt-12 flex flex-col items-start gap-4 border-t pt-8">
            <p className="text-lg font-semibold">Choose your system to start the latest download:</p>
            <GuideDownloadButtons />
            <a className="font-semibold underline underline-offset-4" href="https://nonmouse.com/#download">
              Compare all installation options
            </a>
            <a className="font-semibold underline underline-offset-4" href="https://github.com/takeyamayuki/NonMouse/releases/latest">
              Latest GitHub release
            </a>
            <a className="font-semibold underline underline-offset-4" href="/contact">
              Contact support
            </a>
          </div>
        </div>
      </article>
      <Footer />
    </main>
  );
}
