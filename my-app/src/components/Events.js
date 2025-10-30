import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function UpcomingEvents() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const events = [
    {
      id: 1,
      image:
        "https://i.pinimg.com/736x/b1/ae/f9/b1aef9ae2aa96e592dc7e9991c2c8ce0.jpg",
      date: "11th March 2023",
      title: "MAHA SHIVRATRI",
    },
    {
      id: 2,
      image:
        "https://as2.ftcdn.net/v2/jpg/05/90/86/43/1000_F_590864324_5vG63mEsP9zcuJPoJZD6myOcz3ghlDr7.jpg",
      date: "19th Sept 2023",
      title: "GANESHA CHATURTHI",
    },
    {
      id: 3,
      image:
        "https://tse2.mm.bing.net/th/id/OIP.j3d0SnlD8muCH8cNgtKgVAHaFj?w=2000&h=1500&rs=1&pid=ImgDetMain&o=7&rm=3",
      date: "06th Sept 2023",
      title: "KRISHNA JANMASHTAMI",
    },
    {
      id: 4,
      image:
        "https://img.freepik.com/premium-photo/lord-mahadev-background_669954-61525.jpg",
      date: "15th Oct 2023",
      title: "DURGA PUJA",
    },
    {
      id: 5,
      image:
        "https://tse4.mm.bing.net/th/id/OIP.4Sm8QCMbj2qnPWFqEpbabAHaKj?rs=1&pid=ImgDetMain&o=7&rm=3",
      date: "24th Oct 2023",
      title: "DIWALI",
    },
    {
      id: 6,
      image:
        "https://img.freepik.com/premium-photo/shree-krishna-hd-high-resolution-images-wallpaper_555090-95681.jpg",
      date: "12th Nov 2023",
      title: "RAM NAVAMI",
    },
  ];

  const itemsPerPage = window.innerWidth < 768 ? 1 : 3;
  const maxIndex = Math.max(0, events.length - itemsPerPage);

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => Math.min(maxIndex, prev + 1));
  };

  const visibleEvents = events.slice(currentIndex, currentIndex + itemsPerPage);

  return (
    <div
      className="w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8"
      style={{ backgroundColor: "#8B7283" }}
    >
      <div className="max-w-7xl mx-auto">
        {/* Header with Navigation */}
        <div className="mb-12">
          {/* Title and Description - Centered */}
          <div className="text-center mb-8">
            <h2
              className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4"
              style={{ color: "#FFFFFF" }}
            >
              Upcoming Events
            </h2>
            <p
              className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
              style={{ color: "#F5E6F0" }}
            >
              Discover why thousands of devotees trust us for their spiritual
              journey and sacred ceremonies
            </p>
          </div>

          {/* Navigation Buttons - Top Right */}
          <div className="flex justify-end gap-3 px-8 sm:px-12 lg:px-20">
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className="disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-full p-2.5 transition-all duration-200 shadow-lg hover:opacity-90"
              style={{ backgroundColor: "#5C4752" }}
              aria-label="Previous events"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              onClick={handleNext}
              disabled={currentIndex >= maxIndex}
              className="disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-full p-2.5 transition-all duration-200 shadow-lg hover:opacity-90"
              style={{ backgroundColor: "#5C4752" }}
              aria-label="Next events"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Events Grid */}
        <div className="overflow-hidden px-8 sm:px-12 lg:px-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 transition-all duration-500 ease-in-out">
            {visibleEvents.map((event) => (
              <div key={event.id} className="text-center">
                {/* Event Image */}
                <div className="mb-6 overflow-hidden shadow-lg">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-80 sm:h-96 object-cover transition-transform duration-300 hover:scale-105"
                  />
                </div>

                {/* Event Details */}
                <div className="space-y-3">
                  <p
                    className="text-sm font-medium"
                    style={{ color: "#F5E6F0" }}
                  >
                    {event.date}
                  </p>
                  <h3
                    className="text-lg sm:text-xl font-bold"
                    style={{ color: "#FFFFFF" }}
                  >
                    {event.title}
                  </h3>

                  {/* Read More Button */}
                  <button
                    className="mt-4 px-6 py-2 text-white font-semibold rounded-md transition-all duration-200 hover:opacity-90 shadow-md"
                    style={{ backgroundColor: "#5C4752" }}
                  >
                    Read More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
