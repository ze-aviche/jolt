import Link from 'next/link';

export default function Hero() {
  return (
    <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white via-blue-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-6 animate-fade-in-up">
            <div className="inline-block">
              <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                🚀 AI-Powered Job Search
              </span>
            </div>

            <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Land Your Dream Job
              <span className="block gradient-text">Faster Than Ever</span>
            </h1>

            <p className="text-xl text-gray-600 leading-relaxed max-w-lg">
              Jolt uses advanced AI to understand your skills, match you with ideal positions, and
              prepare you for interviews. Your personal job search assistant, available 24/7.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all transform hover:scale-105">
                Start Your Journey
              </button>
              <button className="px-8 py-4 border-2 border-gray-300 text-gray-900 font-semibold rounded-lg hover:border-gray-400 hover:bg-gray-50 transition-all">
                Watch Demo
              </button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-8 border-t border-gray-200">
              <div>
                <p className="text-3xl font-bold text-gray-900">10K+</p>
                <p className="text-gray-600 text-sm">Jobs Matched</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">85%</p>
                <p className="text-gray-600 text-sm">Interview Rate</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-gray-900">2.5x</p>
                <p className="text-gray-600 text-sm">Faster Placement</p>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative animate-slide-in-right">
            <div className="relative w-full h-96 lg:h-full min-h-500 glass-effect rounded-2xl p-8 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 opacity-10"></div>
              <div className="relative z-10 h-full flex flex-col items-center justify-center space-y-6">
                {/* Mockup Cards */}
                <div className="w-full space-y-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="bg-white/60 backdrop-blur rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow"
                    >
                      <div className="h-3 bg-gradient-to-r from-blue-400 to-purple-400 rounded w-1/3 mb-2"></div>
                      <div className="h-2 bg-gray-200 rounded w-full"></div>
                    </div>
                  ))}
                </div>

                {/* Floating Elements */}
                <div className="absolute top-10 right-10 w-12 h-12 bg-green-400 rounded-full animate-bounce"></div>
                <div className="absolute bottom-10 left-10 w-8 h-8 bg-blue-400 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
