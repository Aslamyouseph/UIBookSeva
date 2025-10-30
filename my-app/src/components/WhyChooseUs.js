import { Heart, Users, Clock, Shield, Award, Sparkles } from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      id: 1,
      icon: <Heart className="w-8 h-8" />,
      title: "Divine Atmosphere",
      description:
        "Experience peace and tranquility in our sacred space designed for spiritual growth and meditation.",
    },
    {
      id: 2,
      icon: <Users className="w-8 h-8" />,
      title: "Experienced Priests",
      description:
        "Our learned and dedicated priests perform all rituals with authenticity and devotion.",
    },
    {
      id: 3,
      icon: <Clock className="w-8 h-8" />,
      title: "Flexible Timings",
      description:
        "Open from early morning to late evening to accommodate all devotees' schedules.",
    },
    {
      id: 4,
      icon: <Shield className="w-8 h-8" />,
      title: "Traditional Values",
      description:
        "We maintain authentic Vedic traditions while embracing modern convenience and comfort.",
    },
    {
      id: 5,
      icon: <Award className="w-8 h-8" />,
      title: "Trusted Community",
      description:
        "Serving our community for over 50 years with dedication, trust, and spiritual guidance.",
    },
    {
      id: 6,
      icon: <Sparkles className="w-8 h-8" />,
      title: "Special Events",
      description:
        "Regular festivals, cultural programs, and spiritual discourses throughout the year.",
    },
  ];

  return (
    <div
      className="w-full py-16 lg:py-24 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: "#F5F5F5" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Why Choose Us
          </h2>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Discover why thousands of devotees trust us for their spiritual
            journey and sacred ceremonies
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="group bg-white rounded-2xl p-8 lg:p-10 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 border-2 border-gray-100"
            >
              {/* Icon */}
              <div className="mb-6">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110 shadow-lg"
                  style={{ backgroundColor: "#FFE5CC" }}
                >
                  <div className="text-orange-600 transition-transform duration-300 group-hover:rotate-12">
                    {feature.icon}
                  </div>
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 group-hover:text-orange-600 transition-colors duration-300">
                {feature.title}
              </h3>

              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                {feature.description}
              </p>

              {/* Decorative Element */}
              <div className="mt-6 h-1 w-0 group-hover:w-16 bg-orange-500 transition-all duration-300 rounded-full"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
