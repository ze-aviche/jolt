export default function Features() {
  const features = [
    {
      icon: '🎯',
      title: 'Smart Job Matching',
      description:
        'AI analyzes your skills and preferences to find the perfect job opportunities tailored just for you.',
    },
    {
      icon: '💼',
      title: 'Resume Optimization',
      description:
        'Automatically optimize your resume for each position and increase your chances of getting noticed.',
    },
    {
      icon: '🤖',
      title: 'Interview Prep',
      description:
        'Get personalized interview questions, practice with AI, and receive instant feedback on your responses.',
    },
    {
      icon: '📊',
      title: 'Market Insights',
      description:
        'Stay updated with salary trends, company insights, and industry benchmarks to negotiate better offers.',
    },
    {
      icon: '📧',
      title: 'Application Tracking',
      description:
        'Manage all your applications in one place with status updates and follow-up reminders.',
    },
    {
      icon: '🚀',
      title: 'Career Guidance',
      description:
        'Get AI-powered career advice, skill recommendations, and growth strategies for your future.',
    },
  ];

  return (
    <section
      id="features"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
            Features
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Everything You Need to
            <span className="block gradient-text">Succeed in Your Job Search</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive tools designed to accelerate your career journey and help you land
            your dream role.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group p-8 rounded-xl border border-gray-200 hover:border-purple-300 hover:shadow-lg transition-all duration-300 hover:bg-gradient-to-br hover:from-purple-50 to-transparent"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all transform hover:scale-105">
            Explore All Features
          </button>
        </div>
      </div>
    </section>
  );
}
