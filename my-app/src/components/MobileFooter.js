import { useState } from "react";
import { Home, CalendarCheck, Bell, User, Phone } from "lucide-react";

export default function Header() {
  const [notifications] = useState(3);

  return (
    <>
      {/* Mobile Bottom Navigation - Only visible on mobile */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-50 shadow-2xl"
        style={{
          backgroundColor: "#FFFFFF",
          borderTop: "3px solid #fb923c",
        }}
      >
        <div className="grid grid-cols-5 h-16">
          {/* Home */}
          <a
            href="/"
            className="flex flex-col items-center justify-center text-gray-600 hover:text-orange-500 hover:bg-orange-50 transition-all duration-200"
          >
            <Home className="h-6 w-6" />
            <span className="text-xs mt-1 font-medium">Home</span>
          </a>

          {/* Contact */}
          <a
            href="/contact"
            className="flex flex-col items-center justify-center text-gray-600 hover:text-orange-500 hover:bg-orange-50 transition-all duration-200"
          >
            <Phone className="h-6 w-6" />
            <span className="text-xs mt-1 font-medium">Contact</span>
          </a>

          {/* Cart */}
          <a
            href="/cart"
            className="flex flex-col items-center justify-center text-gray-600 hover:text-orange-500 hover:bg-orange-50 transition-all duration-200"
          >
            <CalendarCheck className="h-6 w-6" />
            <span className="text-xs mt-1 font-medium">Booking</span>
          </a>

          {/* Notifications */}
          <a
            href="/notifications"
            className="flex flex-col items-center justify-center text-gray-600 hover:text-orange-500 hover:bg-orange-50 transition-all duration-200 relative"
          >
            <Bell className="h-6 w-6" />
            <span className="text-xs mt-1 font-medium">Notifications</span>
            {notifications > 0 && (
              <span className="absolute top-1.5 right-1/4 bg-red-500 text-white text-[10px] rounded-full h-5 w-5 flex items-center justify-center font-bold shadow-md animate-pulse">
                {notifications}
              </span>
            )}
          </a>

          {/* Sign In */}
          <a
            href="/SigninandLogin"
            className="flex flex-col items-center justify-center text-gray-600 hover:text-orange-500 hover:bg-orange-50 transition-all duration-200"
          >
            <User className="h-6 w-6" />
            <span className="text-xs mt-1 font-medium">Sign In</span>
          </a>
        </div>
      </nav>
    </>
  );
}
