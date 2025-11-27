/**
 * Services Section Component
 * 
 * Displays service offerings in card format.
 * Features hover effects and clear pricing indicators.
 */

/* Services data */
const services = [
  {
    title: "Business Websites",
    description: "Professional multi-page websites that showcase your brand, products, and services. Perfect for establishing your online presence.",
    features: [
      "Responsive design",
      "Up to 5 pages",
      "Contact form",
      "SEO optimized",
      "Fast loading",
    ],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    popular: false,
  },
  {
    title: "Landing Pages",
    description: "High-converting single-page designs focused on driving action. Ideal for product launches, campaigns, or lead generation.",
    features: [
      "Conversion optimized",
      "A/B test ready",
      "Lead capture forms",
      "Analytics integration",
      "Mobile-first design",
    ],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    popular: true,
  },
  {
    title: "Small Dashboards",
    description: "Simple, functional dashboards for managing your business data. Great for internal tools or client portals.",
    features: [
      "Data visualization",
      "User authentication",
      "CRUD operations",
      "API integration",
      "Responsive layout",
    ],
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    popular: false,
  },
];

export default function Services() {
  return (
    <section 
      id="services"
      className="bg-secondary-50"
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="section-heading">
            Solutions for Every Budget
          </h2>
          <p className="section-subheading">
            From simple landing pages to full business websites, 
            we have a solution that fits your needs and budget.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div 
              key={service.title}
              className={`card relative ${service.popular ? 'ring-2 ring-primary-500' : ''}`}
            >
              {/* Popular Badge */}
              {service.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-primary-600 text-white text-xs font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Icon */}
              <div className="text-primary-600 mb-6">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-semibold text-secondary-800 mb-4">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-secondary-500 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features List */}
              <ul className="space-y-3 mb-8">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-secondary-600">
                    <svg className="w-5 h-5 text-primary-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <a 
                href="#contact"
                className={`w-full text-center ${service.popular ? 'btn-primary' : 'btn-secondary'}`}
              >
                Get a Quote
              </a>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <p className="text-center text-secondary-400 mt-12 text-sm">
          * All services include mobile responsiveness, basic SEO setup, and 30 days of support.
        </p>
      </div>
    </section>
  );
}
