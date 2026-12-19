import type { Metadata } from "next";
import { Footer } from "../components/Footer";
import { Header } from "../components/Header";
import { GuideDownloadButtons } from "./GuideDownloadButtons";
import { GuideFunnelTracking } from "./GuideFunnelTracking";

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

const quickStartSteps = [
  "Download the Windows or macOS build and unzip it.",
  "Open NonMouse, choose your webcam, and select Above when the camera points down at your hand on the desk.",
  "Set sensitivity, continue, then hold Alt on Windows or Command on macOS only while you want your hand to move the pointer.",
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
      dateModified: "2026-12-20",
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
      "@type": "HowTo",
      "@id": `${pageUrl}#quick-start`,
      name: "Use a webcam as a mouse with your hands on the desk",
      description: "Download NonMouse, position the webcam above your hand, and use the Windows or macOS hotkey to control when the pointer moves.",
      totalTime: "PT5M",
      tool: [{ "@type": "HowToTool", name: "Webcam" }, { "@type": "HowToTool", name: "Windows or macOS computer" }],
      step: quickStartSteps.map((text, index) => ({
        "@type": "HowToStep",
        position: index + 1,
        name: ["Download NonMouse", "Place the webcam", "Use the control hotkey"][index],
        text,
        url: `${pageUrl}#quick-start-step-${index + 1}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "NonMouse", item: "https://nonmouse.com/" },
        { "@type": "ListItem", position: 2, name: "Hands-on-desk webcam mouse guide", item: pageUrl },
      ],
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
      <GuideFunnelTracking />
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

          <section id="quick-start" aria-labelledby="quick-start-heading" className="mt-10 rounded-xl border bg-muted/30 p-6 sm:p-8">
            <h2 id="quick-start-heading" className="text-2xl font-semibold leading-snug">Quick start: webcam mouse in three steps</h2>
            <ol className="mt-5 list-decimal space-y-3 pl-5 leading-7">
              {quickStartSteps.map((step, index) => (
                <li key={step} id={`quick-start-step-${index + 1}`}>{step}</li>
              ))}
            </ol>
            <p className="mt-6 font-semibold">Choose your system to start the latest download:</p>
            <div className="mt-3">
              <GuideDownloadButtons placement="hands_on_desk_guide_quick_start" />
            </div>
          </section>

          <nav aria-label="Guide sections" className="mt-8">
            <p className="font-semibold">Jump to a question:</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {guideQuestions.map((item) => (
                <li key={item.id}>
                  <a className="underline underline-offset-4" href={`#${item.id}`}>{item.question}</a>
                </li>
              ))}
            </ul>
          </nav>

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

          <div id="guide-end-downloads" className="mt-12 flex scroll-mt-24 flex-col items-start gap-4 border-t pt-8">
            <p className="text-lg font-semibold">Choose your system to start the latest download:</p>
            <GuideDownloadButtons placement="hands_on_desk_guide_end" />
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
