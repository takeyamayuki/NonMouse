import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { HowItWorks } from "./components/HowItWorks";
import { Demo } from "./components/Demo";
import { Testimonials } from "./components/Testimonials";
import { Download } from "./components/Download";
import { Footer } from "./components/Footer";
import { SearchOverview } from "./components/SearchOverview";
import { homeStructuredData } from "@/lib/home-structured-data";

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeStructuredData) }}
      />
      <Header />
      <Hero />
      <SearchOverview />
      <Features />
      <HowItWorks />
      <Demo />
      <Testimonials />
      <Download />
      <Footer />
    </main>
  );
}