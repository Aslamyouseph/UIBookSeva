import React from "react";

export default function Banner() {
  return (
    <div className="relative w-full h-screen md:h-[600px] overflow-hidden">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://wallpaperaccess.com/full/374585.jpg')",
        }}
      >
        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-black bg-opacity-40"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 leading-tight">
            Welcome to Divine Blessings
          </h1>

          {/* Subheading */}
          <p className="text-lg sm:text-xl md:text-2xl text-gray-100 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed">
            Experience the spiritual journey and connect with ancient wisdom.
            Join us in celebrating traditions and finding inner peace.
          </p>

          {/* Sanskrit Quote */}
          <div className="mb-8 sm:mb-10">
            <p className="text-xl sm:text-2xl text-orange-300 font-semibold italic mb-2">
              "सत्यमेव जयते"
            </p>
            <p className="text-sm sm:text-base text-gray-200">
              Truth Alone Triumphs
            </p>
          </div>

          {/* CTA Button */}
          <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 px-8 sm:py-4 sm:px-12 rounded-full text-base sm:text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-2xl">
            Explore More
          </button>
        </div>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          className="w-full h-16 sm:h-24 text-white"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
        </svg>
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 border-4 border-orange-400 rounded-full opacity-20 animate-pulse hidden lg:block"></div>
      <div className="absolute bottom-40 right-20 w-32 h-32 border-4 border-orange-400 rounded-full opacity-20 animate-pulse hidden lg:block"></div>
    </div>
  );
}
