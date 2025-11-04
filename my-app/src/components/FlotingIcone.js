import { useState } from "react";
import { Link } from "react-router-dom";
import { Phone, User, Bell, CalendarCheck } from "lucide-react";

export default function FloatingMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    {
      icon: <Phone className="w-5 h-5" />,
      label: "Contact Us",
      color: "bg-blue-500 hover:bg-blue-600",
      link: "/contact",
    },
    {
      icon: <User className="w-5 h-5" />,
      label: "Sign In",
      color: "bg-green-500 hover:bg-green-600",
      link: "/SigninandLogin",
    },
    {
      icon: <Bell className="w-5 h-5" />,
      label: "Notifications",
      color: "bg-purple-500 hover:bg-purple-600",
      link: "/Notifications", 
    },
    {
      icon: <CalendarCheck className="w-5 h-5" />,
      label: "My Bookings",
      color: "bg-orange-500 hover:bg-orange-600",
      link: "/bookings", // 👈 link for My Bookings
    },
  ];

  return (
    <div className="fixed bottom-8 right-8 z-50 hidden lg:block">
      <div className="relative">
        {/* Menu Items */}
        <div className="absolute bottom-24 right-0 flex flex-col-reverse gap-3">
          {menuItems.map((item, index) => (
            <div
              key={index}
              className={`transition-all duration-300 relative group ${
                isOpen
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10 pointer-events-none"
              }`}
              style={{
                transitionDelay: isOpen ? `${index * 80}ms` : "0ms",
              }}
            >
              {/* Tooltip */}
              <span className="absolute right-16 top-1/2 -translate-y-1/2 bg-gray-900 text-white text-sm px-3 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                {item.label}
              </span>

              {/* Icon Button with Link */}
              <Link
                to={item.link}
                className={`${item.color} text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-opacity-50`}
                title={item.label}
              >
                {item.icon}
              </Link>
            </div>
          ))}
        </div>

        {/* Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`relative bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white w-16 h-16 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-4 focus:ring-orange-500 focus:ring-opacity-50 ${
            isOpen ? "scale-90 rotate-90" : "scale-100 rotate-0"
          }`}
        >
          {/* Hamburger Lines */}
          <div className="relative w-6 h-6 mx-auto">
            <span
              className={`absolute left-0 w-full h-0.5 bg-white rounded transition-all duration-300 ${
                isOpen
                  ? "top-1/2 -translate-y-1/2 rotate-45"
                  : "top-1 translate-y-0 rotate-0"
              }`}
            />
            <span
              className={`absolute left-0 top-1/2 -translate-y-1/2 w-full h-0.5 bg-white rounded transition-all duration-300 ${
                isOpen ? "scale-0" : "scale-100"
              }`}
            />
            <span
              className={`absolute left-0 w-full h-0.5 bg-white rounded transition-all duration-300 ${
                isOpen
                  ? "top-1/2 -translate-y-1/2 -rotate-45"
                  : "bottom-1 translate-y-0 rotate-0"
              }`}
            />
          </div>

          {/* Pulse Animation when closed */}
          {!isOpen && (
            <span className="absolute inset-0 rounded-full bg-orange-500 animate-ping opacity-75"></span>
          )}
        </button>
      </div>
    </div>
  );
}
