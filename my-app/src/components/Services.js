import React from "react";
import { Link } from "react-router-dom";
export default function TempleServices() {
  const services = [
    {
      id: 1,
      image: "/assets/diety-icon.jpg",
      alt: "Temples",
      title: "Temples",
      color: "#FF6B35",
      link: "/TempleList", // add the link here
    },
    {
      id: 2,
      image: "/assets/location.jpg",
      alt: "Seva",
      title: "Seva",
      color: "#E63946",
      link: "/PoojaList",
    },
    {
      id: 3,
      image: "/assets/pooja-icon.jpg",
      alt: "Pooja",
      title: "Pooja",
      color: "#F77F00",
    },
    {
      id: 4,
      image: "/assets/kalasam.jpg",
      alt: "Virtual Queue",
      title: "Virtual Queue",
      color: "#D62828",
    },
    {
      id: 5,
      image: "/assets/lotus.jpg",
      alt: "Prashad",
      title: "Prashad",
      color: "#F4A261",
    },
    {
      id: 6,
      image: "/assets/pooja-icon.jpg",
      alt: "Live Darshan",
      title: "Live Darshan",
      color: "#E76F51",
    },
    {
      id: 7,
      image: "/assets/diety-icon.jpg",
      alt: "Virtual Queue",
      title: "Virtual Queue",
      color: "#FF6B35",
    },
    {
      id: 8,
      image: "/assets/location.jpg",
      alt: "Temples",
      title: "Temples",
      color: "#E63946",
    },
    {
      id: 9,
      image: "/assets/pooja-icon.jpg",
      alt: "Seva",
      title: "Seva",
      color: "#F77F00",
    },
    {
      id: 10,
      image: "/assets/diety-icon.jpg",
      alt: "Pooja",
      title: "Pooja",
      color: "#D62828",
    },
    {
      id: 11,
      image: "/assets/pooja-icon.jpg",
      alt: "Prashad",
      title: "Prashad",
      color: "#F4A261",
    },
    {
      id: 12,
      image: "/assets/kalasam.jpg",
      alt: "Live Darshan",
      title: "Live Darshan",
      color: "#E76F51",
    },
  ];

  return (
    <div className="w-full px-4 py-0 sm:py-8 bg-gradient-to-b">
      <div className="max-w-6xl mx-auto">
        {/* Services Grid - 3 columns on mobile, 6 columns on desktop */}
        <div className="grid grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8">
          {services.map((service) => (
            <Link
              key={service.id}
              to={service.link}
              className="flex flex-col items-center justify-center gap-3"
            >
              <div
                className="w-16 h-16 sm:w-20 sm:h-20 lg:w-24 lg:h-24 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300 hover:scale-110 hover:shadow-2xl cursor-pointer bg-white shadow-lg"
                style={{
                  border: `3px solid ${service.color}`,
                }}
              >
                <img
                  src={service.image}
                  alt={service.alt}
                  className="w-full h-full object-cover transition-transform duration-300 hover:rotate-12"
                />
              </div>

              <h3
                className="text-xs sm:text-sm lg:text-base font-semibold text-center"
                style={{ color: service.color }}
              >
                {service.title}
              </h3>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
