import React from "react";
import { Home, Heart, Zap, Gift, Video, Users } from "lucide-react";

export default function TempleServices() {
  const services = [
    {
      id: 1,
      icon: <Home className="w-8 h-8" />,
      title: "TEMPLES",
      description:
        "Explore detailed information about temples, their history, architecture, and spiritual significance.",
    },
    {
      id: 2,
      icon: <Heart className="w-8 h-8" />,
      title: "SEVA",
      description:
        "Participate in seva activities and volunteer opportunities to support the community and temple welfare.",
    },
    {
      id: 3,
      icon: <Zap className="w-8 h-8" />,
      title: "POOJA",
      description:
        "Book and perform poojas with ease, including details about rituals, timings, and offerings.",
    },
    {
      id: 4,
      icon: <Gift className="w-8 h-8" />,
      title: "PRASHAD",
      description:
        "Order and receive prashad (holy offerings) prepared in the temple, delivered to your home.",
    },
    {
      id: 5,
      icon: <Video className="w-8 h-8" />,
      title: "LIVE DARSHAN",
      description:
        "Experience live darshan of deities from the comfort of your home through high-quality streaming.",
    },
    {
      id: 6,
      icon: <Users className="w-8 h-8" />,
      title: "VIRTUAL QUEUE",
      description:
        "Join a virtual queue to manage temple visits efficiently, avoiding long waiting lines.",
    },
  ];

  return (
    <div className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8 sm:mb-12">
          <h2
            className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
            style={{ color: "#2D1F27" }}
          >
            Our Services
          </h2>
          <p
            className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#6B5563" }}
          >
            Guiding Your Spiritual Journey with Trusted Services
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8 px-4 sm:px-8 lg:px-16">
          {services.map((service) => (
            <div
              key={service.id}
              className="group bg-white overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-3 rounded-xl border-2 border-gray-200"
            >
              <div className="p-6 sm:p-8">
                {/* Icon */}
                <div className="mb-6">
                  <div
                    className="w-20 h-20 rounded-full flex items-center justify-center mx-auto transition-all duration-300 group-hover:scale-110 shadow-lg"
                    style={{ backgroundColor: "#FFE5CC" }}
                  >
                    <div className="text-orange-600 transition-transform duration-300 group-hover:rotate-12">
                      {service.icon}
                    </div>
                  </div>
                </div>

                {/* Title */}
                <h3
                  className="text-xl sm:text-2xl font-bold mb-4 text-center"
                  style={{ color: "#2D1F27" }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  className="text-sm sm:text-base leading-relaxed text-center"
                  style={{ color: "#6B5563" }}
                >
                  {service.description}
                </p>
                <div className="mt-6 h-1 w-0 group-hover:w-16 bg-orange-500 transition-all duration-300 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
