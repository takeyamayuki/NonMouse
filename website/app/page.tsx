import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { HowItWorks } from "./components/HowItWorks";
import { Demo } from "./components/Demo";
import { Download } from "./components/Download";
import { Pro } from "./components/Pro";
import { Footer } from "./components/Footer";
import { SearchOverview } from "./components/SearchOverview";
import { DownloadFunnelTracking } from "./components/DownloadFunnelTracking";
import { homeStructuredData } from "@/lib/home-structured-data";

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />
      <DownloadFunnelTracking />
      <a
        href="#download"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
      >
        Skip to downloads
      </a>
      <Header />
      <Hero />
      <SearchOverview />
      <Features />
      <HowItWorks />
      <Demo />
      <Download />
      <Pro />
      <Footer />
    </main>
  );
}