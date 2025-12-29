import { useState } from "react";
import { Phone, User, Bell, CalendarCheck, X } from "lucide-react";

export default function FloatingMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    {
      icon: <Phone className="w-6 h-6" />,
      label: "Contact Us",
      color: "bg-orange-500 hover:bg-orange-600",
      link: "/contact",
    },
    {
      icon: <User className="w-6 h-6" />,
      label: "Sign In",
      color: "bg-orange-500 hover:bg-orange-600",
      link: "/SigninandLogin",
    },
    {
      icon: <Bell className="w-6 h-6" />,
      label: "Notifications",
      color: "bg-orange-500 hover:bg-orange-600",
      link: "/Notifications",
    },
    {
      icon: <CalendarCheck className="w-6 h-6" />,
      label: "My Bookings",
      color: "bg-orange-500 hover:bg-orange-600",
      link: "/bookings",
    },
  ];

  const handleItemClick = (link) => {
    console.log(`Navigating to: ${link}`);
    // In your actual app, replace this with: navigate(link) or your router logic
    setIsOpen(false);
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Floating Button - Top Right */}
      <div className="hidden md:block fixed top-8 right-8 z-50">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`relative bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white w-16 h-16 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-orange-500 focus:ring-opacity-50 ${
            isOpen ? "scale-90" : "scale-100"
          }`}
        >
          {/* Icon */}
          <div className="relative w-6 h-6 mx-auto">
            {isOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <>
                <span className="absolute left-0 top-1 w-full h-0.5 bg-white rounded" />
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-white rounded" />
                <span className="absolute left-0 bottom-1 w-full h-0.5 bg-white rounded" />
              </>
            )}
          </div>

          {/* Pulse Animation when closed */}
          {!isOpen && (
            <span className="absolute inset-0 rounded-full bg-orange-500 animate-ping opacity-75"></span>
          )}
        </button>
      </div>

      {/* Modal - Expands from button */}
      <div
        className={`fixed top-8 right-8 z-50 transition-all duration-500 ease-out ${
          isOpen
            ? "opacity-100 scale-100"
            : "opacity-0 scale-0 pointer-events-none"
        }`}
        style={{
          transformOrigin: "top right",
        }}
      >
        <div className="bg-white rounded-2xl shadow-2xl p-8 w-80 mt-20">
          {/* Modal Header */}
          <div className="mb-6">
            <h3 className="text-2xl font-bold text-gray-800">Quick Actions</h3>
            <p className="text-gray-500 text-sm mt-1">Choose an option below</p>
          </div>

          {/* Menu Items Grid */}
          <div className="grid grid-cols-2 gap-4">
            {menuItems.map((item, index) => (
              <button
                key={index}
                onClick={() => handleItemClick(item.link)}
                className={`${item.color} text-white rounded-xl p-6 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-lg group`}
                style={{
                  animation: isOpen
                    ? `slideIn 0.4s ease-out ${index * 0.1}s both`
                    : "none",
                }}
              >
                <div className="transform group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <span className="text-sm font-medium text-center leading-tight">
                  {item.label}
                </span>
              </button>
            ))}
          </div>

          {/* Close hint */}
          <div className="mt-6 text-center text-xs text-gray-400">
            Click outside or press × to close
          </div>
        </div>
      </div>

      {/* Keyframe animation */}
      <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.8);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </>
  );
}
