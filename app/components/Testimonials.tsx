export default function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      role: 'Product Manager',
      company: 'Tech Startup',
      image: '👩‍💼',
      text: 'Jolt helped me land my dream job in just 3 weeks. The AI matching was incredibly accurate and the interview prep was game-changing.',
      rating: 5,
    },
    {
      name: 'Michael Chen',
      role: 'Senior Engineer',
      company: 'Fortune 500',
      image: '👨‍💻',
      text: 'The resume optimization feature alone increased my interview callbacks by 300%. Jolt is worth every penny.',
      rating: 5,
    },
    {
      name: 'Emma Rodriguez',
      role: 'Marketing Director',
      company: 'Growth Company',
      image: '👩‍🦱',
      text: 'Outstanding career guidance and salary negotiation support. I got a 25% higher offer thanks to the insights.',
      rating: 5,
    },
    {
      name: 'James Wilson',
      role: 'Data Scientist',
      company: 'AI Company',
      image: '👨‍🦲',
      text: 'The personalized job recommendations saved me hours of research. Best investment in my career.',
      rating: 5,
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-purple-50 to-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <span className="inline-block px-4 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-semibold">
            Success Stories
          </span>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">
            Join Thousands Who Found
            <span className="block gradient-text">Their Dream Jobs</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="p-8 rounded-xl bg-white border border-gray-200 hover:shadow-lg transition-all hover:border-purple-200"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400">
                    ⭐
                  </span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 leading-relaxed mb-6 italic">
                &quot;{testimonial.text}&quot;
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="text-4xl">{testimonial.image}</div>
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-600">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <p className="text-4xl font-bold gradient-text">50K+</p>
            <p className="text-gray-600 text-sm mt-2">Users</p>
          </div>
          <div>
            <p className="text-4xl font-bold gradient-text">20K+</p>
            <p className="text-gray-600 text-sm mt-2">Jobs Filled</p>
          </div>
          <div>
            <p className="text-4xl font-bold gradient-text">4.9★</p>
            <p className="text-gray-600 text-sm mt-2">Average Rating</p>
          </div>
          <div>
            <p className="text-4xl font-bold gradient-text">85%</p>
            <p className="text-gray-600 text-sm mt-2">Success Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
}
