/**
 * About / Why Us Section Component
 * 
 * 3-column layout showcasing key selling points.
 * Features icon cards with hover animations.
 */

/* Selling points data */
const sellingPoints = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "Budget-Optimized Development",
    description: "We focus on what matters most for your business. No unnecessary features, just clean, efficient code that delivers results without breaking the bank.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
    title: "Fast Delivery",
    description: "Get your website live in weeks, not months. Our streamlined process ensures quick turnaround without sacrificing quality or attention to detail.",
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
    ),
    title: "Easy Future Upgrades",
    description: "Built with growth in mind. Add new features, integrate services, or scale your infrastructure seamlessly as your business evolves.",
  },
];

export default function About() {
  return (
    <section 
      id="about"
      className="bg-white"
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
            Why Choose Us
          </span>
          <h2 className="section-heading">
            Built for Businesses Like Yours
          </h2>
          <p className="section-subheading">
            We understand the challenges of starting and growing a business. 
            That&apos;s why we&apos;ve designed our services to be affordable, fast, and scalable.
          </p>
        </div>

        {/* 3-Column Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {sellingPoints.map((point, index) => (
            <div 
              key={point.title}
              className="card group text-center"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primary-100 text-primary-600 rounded-2xl mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                {point.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-secondary-800 mb-4">
                {point.title}
              </h3>

              {/* Description */}
              <p className="text-secondary-500 leading-relaxed">
                {point.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-secondary-500 mb-4">
            Ready to get started with a website that fits your budget?
          </p>
          <a 
            href="#contact" 
            className="text-primary-600 font-semibold hover:text-primary-700 inline-flex items-center gap-2 transition-colors"
          >
            Let&apos;s Talk
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
