export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Create Your Profile',
      description: 'Sign up and tell us about your skills, experience, and career goals.',
      icon: '👤',
    },
    {
      number: '02',
      title: 'Get Matched',
      description: 'Our AI analyzes your profile and matches you with ideal job opportunities.',
      icon: '🔍',
    },
    {
      number: '03',
      title: 'Prepare & Apply',
      description: 'Optimize your resume, practice interviews, and apply with confidence.',
      icon: '📝',
    },
    {
      number: '04',
      title: 'Land the Job',
      description: 'Receive offers and negotiate with data-backed insights and our guidance.',
      icon: '✨',
    },
  ];

  return (
    <section
      id="how-it-works"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
            How It Works
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Simple Steps to
            <span className="block gradient-text">Your Dream Job</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              {/* Step Card */}
              <div className="h-full p-8 rounded-xl border border-gray-200 hover:border-blue-300 transition-all bg-white hover:shadow-lg">
                {/* Number */}
                <div className="text-5xl font-bold text-blue-600 opacity-20 mb-4">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="text-5xl mb-6 group-hover:scale-110 transition-transform">
                  {step.icon}
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600 leading-relaxed">{step.description}</p>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-blue-600 to-transparent transform -translate-y-1/2"></div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center space-y-4">
          <p className="text-lg text-gray-600">
            Ready to accelerate your job search?
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all transform hover:scale-105">
            Get Started Free
          </button>
        </div>
      </div>
    </section>
  );
}
