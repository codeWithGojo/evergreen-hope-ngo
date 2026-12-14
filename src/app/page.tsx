import { UIProvider } from "@/lib/ui";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Statistics } from "@/components/Statistics";
import { About } from "@/components/About";
import { ProblemSection } from "@/components/ProblemSection";
import { ImpactCards } from "@/components/ImpactCards";
import { DonationSection } from "@/components/DonationSection";
import { VolunteerSection } from "@/components/VolunteerSection";
import { Testimonials } from "@/components/Testimonials";
import { Campaigns } from "@/components/Campaigns";
import { Stories } from "@/components/Stories";
import { Newsletter } from "@/components/Newsletter";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";

export default function Home() {
  return (
    <UIProvider>
      <Navbar />
      <main id="main">
        <Hero />
        <Statistics />
        <About />
        <ProblemSection />
        <ImpactCards />
        <DonationSection />
        <VolunteerSection />
        <Testimonials />
        <Campaigns />
        <Stories />
        <Newsletter />
      </main>
      <Footer />
      <FloatingActions />
    </UIProvider>
  );
}
