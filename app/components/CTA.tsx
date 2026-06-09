export default function CTA() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <h2 className="text-4xl lg:text-5xl font-bold text-white">
            Ready to Transform Your Job Search?
          </h2>
          <p className="text-xl text-blue-100 leading-relaxed">
            Join thousands of job seekers who are landing their dream roles with Jolt.
            Start free today, no credit card required.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
          <button className="px-8 py-4 bg-white text-purple-600 font-semibold rounded-lg hover:shadow-lg transition-all transform hover:scale-105">
            Start Your Journey
          </button>
          <button className="px-8 py-4 border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all">
            Schedule a Demo
          </button>
        </div>

        {/* Trust Indicators */}
        <div className="pt-8 border-t border-white/30">
          <p className="text-blue-100 text-sm mb-4">Trusted by professionals from</p>
          <div className="flex flex-wrap justify-center gap-8 opacity-90">
            <span className="text-white font-semibold">Google</span>
            <span className="text-white font-semibold">Microsoft</span>
            <span className="text-white font-semibold">Amazon</span>
            <span className="text-white font-semibold">Meta</span>
            <span className="text-white font-semibold">Apple</span>
          </div>
        </div>
      </div>
    </section>
  );
}
