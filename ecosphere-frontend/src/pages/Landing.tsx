import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import DashboardPreview from "../components/landing/DashboardPreview";
import TrustedCompanies from "../components/landing/TrustedCompanies";
import Modules from "../components/landing/Modules";
import Stats from "../components/landing/Stats";
import FAQ from "../components/landing/FAQ";
import CTA from "../components/landing/CTA";
import Footer from "../components/landing/Footer";

export default function Landing() {
  return (
    <>
      <Navbar />
      <Hero />
      <DashboardPreview />
      <TrustedCompanies />
      <Modules />
      <Stats />
      <FAQ />
      <CTA />
      <Footer />
    </>
  );
}