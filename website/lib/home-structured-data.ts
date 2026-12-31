export const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://nonmouse.com/#website",
      url: "https://nonmouse.com/",
      name: "NonMouse",
      description: "Webcam hand gesture mouse control software for Windows and macOS.",
    },
    {
      "@type": "Person",
      "@id": "https://nonmouse.com/#creator",
      name: "Yuki Takeyama",
      url: "https://github.com/takeyamayuki",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://nonmouse.com/#software",
      name: "NonMouse",
      alternateName: ["Non Mouse", "Webcam Hand Gesture Mouse"],
      applicationCategory: "UtilitiesApplication",
      operatingSystem: ["Windows", "macOS", "Linux"],
      url: "https://nonmouse.com/",
      downloadUrl: "https://github.com/takeyamayuki/NonMouse/releases",
      author: { "@id": "https://nonmouse.com/#creator" },
      description:
        "NonMouse uses a computer webcam to detect hand gestures and translate hand movement into cursor control. Webcam input is processed locally on the device.",
      featureList: [
        "Hand gesture cursor control",
        "Webcam-based hand tracking",
        "Hold Alt on Windows or Command on macOS for pointer control; Linux tracks without a hotkey",
        "Windows and macOS downloads",
        "Local webcam processing",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://nonmouse.com/#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What is NonMouse?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "NonMouse is desktop software that uses a webcam to detect hand gestures and translate hand movement into mouse cursor control.",
          },
        },
        {
          "@type": "Question",
          name: "Does NonMouse upload webcam video?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "No. The NonMouse desktop app is designed to process webcam input locally on the device and does not send webcam video to a NonMouse server.",
          },
        },
        {
          "@type": "Question",
          name: "Which operating systems are supported?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Choose a ZIP for Windows (x86-64) or macOS (Apple silicon). On Linux, install the Python package via PyPI. See downloads and Linux instructions.",
          },
        },
      ],
    },
  ],
};
