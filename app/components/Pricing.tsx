export default function Pricing() {
  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      description: 'Perfect for getting started',
      features: [
        'Up to 5 job matches per week',
        'Basic resume review',
        'Email job alerts',
        'Profile creation',
        'Community access',
      ],
      cta: 'Get Started',
      highlighted: false,
    },
    {
      name: 'Professional',
      price: '$9.99',
      period: '/month',
      description: 'Most popular for active job seekers',
      features: [
        'Unlimited job matches',
        'AI-powered resume optimization',
        'Interview prep with AI',
        'Salary insights',
        'Application tracking',
        'Priority support',
        'Personalized recommendations',
      ],
      cta: 'Start Free Trial',
      highlighted: true,
    },
    {
      name: 'Executive',
      price: '$24.99',
      period: '/month',
      description: 'For senior roles and negotiations',
      features: [
        'Everything in Professional',
        'Executive career coaching',
        'Salary negotiation guidance',
        'C-level job matching',
        'Custom interview prep',
        '1-on-1 consultation',
        'White-glove onboarding',
      ],
      cta: 'Contact Sales',
      highlighted: false,
    },
  ];

  return (
    <section
      id="pricing"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold">
            Pricing
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Simple, Transparent
            <span className="block gradient-text">Pricing Plans</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the perfect plan for your job search journey. No hidden fees, cancel anytime.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative rounded-2xl transition-all duration-300 ${
                plan.highlighted
                  ? 'lg:scale-105 border-2 border-purple-600 shadow-2xl bg-gradient-to-b from-purple-50 to-white'
                  : 'border-2 border-gray-200 bg-white hover:border-gray-300'
              }`}
            >
              {/* Badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="px-4 py-1 bg-purple-600 text-white text-sm font-semibold rounded-full">
                    Most Popular
                  </span>
                </div>
              )}

              {/* Content */}
              <div className="p-8 space-y-8">
                {/* Plan Name */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-gray-600 text-sm">{plan.description}</p>
                </div>

                {/* Price */}
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold text-gray-900">
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span className="text-gray-600">{plan.period}</span>
                    )}
                  </div>
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 rounded-lg font-semibold transition-all ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg'
                      : 'border-2 border-gray-300 text-gray-900 hover:border-gray-400'
                  }`}
                >
                  {plan.cta}
                </button>

                {/* Features */}
                <ul className="space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="text-green-500 font-bold mt-1">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Note */}
        <div className="mt-16 text-center">
          <p className="text-gray-600 mb-4">
            Have questions? Check our{' '}
            <a href="#" className="text-purple-600 hover:underline font-semibold">
              FAQ
            </a>{' '}
            or{' '}
            <a href="#" className="text-purple-600 hover:underline font-semibold">
              contact us
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
