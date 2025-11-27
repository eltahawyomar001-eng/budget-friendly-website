/**
 * Hero Section Component
 * 
 * The main hero section with headline, subtext, and CTA button.
 * Features subtle fade-in animations using CSS.
 */

import Link from "next/link";

export default function Hero() {
  return (
    <section 
      id="hero"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-50 via-white to-secondary-50 pt-16 lg:pt-20"
    >
      {/* Background decoration - subtle geometric shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-100 rounded-full opacity-50 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary-100 rounded-full opacity-50 blur-3xl" />
      </div>

      <div className="section-container relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge/Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-8 animate-fade-in">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Trusted by 100+ Small Businesses</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-secondary-800 leading-tight mb-6 animate-fade-in-up">
            Affordable Websites That{" "}
            <span className="text-primary-600">Grow With Your Business</span>
          </h1>

          {/* Subtext */}
          <p className="text-lg sm:text-xl lg:text-2xl text-secondary-500 max-w-2xl mx-auto mb-10 animate-fade-in-up animation-delay-100">
            Low-cost, high-impact websites designed for startups and small businesses. 
            Launch fast, scale later.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-200">
            <Link href="#contact" className="btn-primary text-lg px-8 py-4">
              Request a Free Quote
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
            <Link href="#services" className="btn-secondary text-lg px-8 py-4">
              View Services
            </Link>
          </div>

          {/* Trust indicators */}
          <div className="mt-16 pt-10 border-t border-secondary-200 animate-fade-in animation-delay-300">
            <p className="text-sm text-secondary-400 mb-6">Powering businesses across industries</p>
            <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12 opacity-60">
              {/* Placeholder company logos - replace with actual client logos */}
              {["Startup Co", "Tech Hub", "Local Shop", "Growth Inc"].map((company) => (
                <div 
                  key={company}
                  className="text-secondary-400 font-semibold text-lg"
                >
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <Link href="#about" aria-label="Scroll to about section">
          <svg className="w-6 h-6 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </Link>
      </div>
    </section>
  );
}
