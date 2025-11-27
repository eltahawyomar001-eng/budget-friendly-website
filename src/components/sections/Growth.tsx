/**
 * Growth-Ready Section Component
 * 
 * Explains how the website can scale with the business.
 * Features three key scalability aspects: API, CMS, and SEO readiness.
 */

/* Growth features data */
const growthFeatures = [
  {
    title: "API Ready",
    description: "Your website is built to connect. Easily integrate with payment gateways, email services, CRMs, and any third-party tool your business needs.",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    examples: ["Stripe/PayPal", "Mailchimp", "Zapier"],
  },
  {
    title: "CMS Ready",
    description: "Want to manage your own content? We can add a content management system so you can update text, images, and blog posts without any coding.",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
      </svg>
    ),
    examples: ["Contentful", "Sanity", "WordPress"],
  },
  {
    title: "SEO Ready",
    description: "Built with search engines in mind from day one. Proper structure, fast loading, and easy-to-extend SEO features help you get found online.",
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
      </svg>
    ),
    examples: ["Meta tags", "Sitemaps", "Schema markup"],
  },
];

export default function Growth() {
  return (
    <section 
      id="growth"
      className="bg-gradient-to-br from-primary-600 to-primary-800 text-white"
    >
      <div className="section-container">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-white/20 text-white rounded-full text-sm font-medium mb-4 backdrop-blur-sm">
            Built for Growth
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            A Foundation That Scales
          </h2>
          <p className="text-lg sm:text-xl text-primary-100 max-w-2xl mx-auto">
            Start small, dream big. Your website is designed to grow with your business, 
            making future upgrades simple and cost-effective.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {growthFeatures.map((feature) => (
            <div 
              key={feature.title}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/15 transition-colors duration-300"
            >
              {/* Icon */}
              <div className="text-primary-200 mb-6">
                {feature.icon}
              </div>

              {/* Title */}
              <h3 className="text-2xl font-semibold mb-4">
                {feature.title}
              </h3>

              {/* Description */}
              <p className="text-primary-100 leading-relaxed mb-6">
                {feature.description}
              </p>

              {/* Examples */}
              <div className="flex flex-wrap gap-2">
                {feature.examples.map((example) => (
                  <span 
                    key={example}
                    className="inline-block px-3 py-1 bg-white/10 rounded-full text-sm text-primary-100"
                  >
                    {example}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Message */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 p-6 bg-white/10 backdrop-blur-sm rounded-2xl">
            <div className="flex-shrink-0">
              <svg className="w-10 h-10 text-primary-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <div className="text-left">
              <p className="font-semibold text-lg">Future-Proof Your Investment</p>
              <p className="text-primary-200 text-sm">
                No need to rebuild from scratch when you&apos;re ready to expand.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
