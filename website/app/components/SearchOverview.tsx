const questions = [
  {
    question: "What is NonMouse?",
    answer: "NonMouse is desktop software that uses your webcam to detect hand gestures and translate hand movement into mouse cursor control.",
  },
  {
    question: "Does NonMouse upload webcam video?",
    answer: "No. The desktop app is designed to process webcam input locally on your device. NonMouse does not operate a server that receives or stores webcam video from the app.",
  },
  {
    question: "Which operating systems are supported?",
    answer: (
      <>
        Choose a ZIP for Windows (x86-64) or macOS (Apple silicon). On Linux, install the Python package via PyPI. See{" "}
        <a className="font-semibold text-foreground underline underline-offset-4" href="#download">
          downloads and Linux instructions
        </a>
        .
      </>
    ),
  },
];

export function SearchOverview() {
  return (
    <section aria-labelledby="about-nonmouse" className="border-y bg-muted/30 py-16">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <h2 id="about-nonmouse" className="text-3xl font-bold tracking-tight md:text-4xl">
            Webcam hand gesture mouse control for Windows and macOS
          </h2>
          <p className="mt-5 text-lg leading-8 text-muted-foreground">
            NonMouse tracks your hand locally with a standard webcam. Hold Alt on Windows or Command on macOS to move the pointer with your hand. Release the key to keep typing without moving the pointer. On Linux, the pointer follows your hand whenever the camera detects it, with no hotkey.
          </p>

          <div id="faq" className="mt-10 grid gap-6 md:grid-cols-2">
            {questions.map(({ question, answer }) => (
              <article key={question} className="rounded-xl border bg-background p-6 shadow-sm">
                <h3 className="text-lg font-semibold">{question}</h3>
                <p className="mt-3 leading-7 text-muted-foreground">{answer}</p>
              </article>
            ))}
            <a
              id="hands-on-desk-guide-link"
              href="/hands-on-desk-webcam-mouse"
              className="rounded-xl border bg-background p-6 shadow-sm"
            >
              <h3 className="text-lg font-semibold">
                How do I use a webcam as a mouse while my hands stay on the desk?
              </h3>
              <p className="mt-3 leading-7 text-muted-foreground">
                Open the guide for camera placement, typing, the Windows and macOS downloads, and hand movements.
              </p>
            </a>
          </div>

          <a className="mt-8 inline-flex font-semibold underline underline-offset-4" href="#download">
            View available downloads
          </a>
        </div>
      </div>
    </section>
  );
}