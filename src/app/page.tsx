/**
 * Home Page
 * 
 * Main landing page assembling all sections.
 * This is a single-page website with smooth scroll navigation.
 */

import {
  Header,
  Footer,
  Hero,
  About,
  Services,
  Process,
  Growth,
  Contact,
} from "@/components";

export default function Home() {
  return (
    <>
      {/* Fixed Navigation Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-grow">
        {/* Hero Section - Above the fold */}
        <Hero />

        {/* About / Why Us Section */}
        <About />

        {/* Services Section */}
        <Services />

        {/* Process Section */}
        <Process />

        {/* Growth-Ready Section */}
        <Growth />

        {/* Contact Section */}
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </>
  );
}
