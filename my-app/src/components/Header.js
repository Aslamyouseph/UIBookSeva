import { useState } from "react";
import { Search, Bell, Home, Info, Mail, User } from "lucide-react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
export default function Header() {
  const [notifications] = useState(3);
  const navigate = useNavigate();
  return (
    <>
      {/* Desktop & Mobile Header */}
      <header
        className="shadow-md sticky top-0 z-50"
        style={{ backgroundColor: "#8B7283" }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <div className="flex items-center">
                <Link to="/">
                  <img
                    src="../assets/BookSevaLogo.jpg"
                    alt="BookSeva Logo"
                    className="w-10 h-10 rounded"
                  />
                </Link>
              </div>
            </div>

            {/* Search Bar - Desktop & Mobile */}
            <div className="flex-1 max-w-2xl mx-4">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="text"
                  placeholder="Search..."
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-400 focus:outline-none focus:placeholder-gray-300 focus:ring-2 focus:ring-white focus:border-transparent text-sm text-gray-900"
                />
              </div>
            </div>

            {/* Desktop Navigation - Only visible on desktop */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                to="/"
                className="text-white hover:text-gray-200 font-medium transition-colors duration-200 flex items-center space-x-1"
              >
                <Home className="h-4 w-4" />
                <span>Home</span>
              </Link>
              <Link
                to="/AboutUs"
                className="text-white hover:text-gray-200 font-medium transition-colors duration-200 flex items-center space-x-1"
              >
                <Info className="h-4 w-4" />
                <span>About Us</span>
              </Link>
              <Link
                to="/contact"
                className="text-white hover:text-gray-200 font-medium transition-colors duration-200 flex items-center space-x-1"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Us</span>
              </Link>
              <Link
                to="/SigninandLogin"
                className="text-white hover:text-gray-200 font-medium transition-colors duration-200 flex items-center space-x-1"
              >
                <User className="h-5 w-5" />
                <span>Sign In</span>
              </Link>
              <button
                onClick={() => navigate("/Notifications")}
                className="relative text-white hover:text-gray-200 transition-colors duration-200"
              >
                <Bell className="h-6 w-6" />

                {notifications > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-semibold">
                    {notifications}
                  </span>
                )}
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation - Only visible on mobile */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 border-t border-gray-300 z-50 shadow-lg"
        style={{ backgroundColor: "#8B7283" }}
      >
        <div className="grid grid-cols-5 h-16">
          <Link
            to="/"
            className="flex flex-col items-center justify-center text-white hover:text-gray-200 hover:bg-opacity-80 transition-colors duration-200"
          >
            <Home className="h-6 w-6" />
            <span className="text-xs mt-1 font-medium">Home</span>
          </Link>
          <Link
            to="/AboutUs"
            className="flex flex-col items-center justify-center text-white hover:text-gray-200 hover:bg-opacity-80 transition-colors duration-200"
          >
            <Info className="h-6 w-6" />
            <span className="text-xs mt-1 font-medium">About</span>
          </Link>
          <Link
            to="/contact"
            className="flex flex-col items-center justify-center text-white hover:text-gray-200 hover:bg-opacity-80 transition-colors duration-200"
          >
            <Mail className="h-6 w-6" />
            <span className="text-xs mt-1 font-medium">Contact</span>
          </Link>
          <button
            onClick={() => navigate("/Notifications")}
            className="flex flex-col items-center justify-center text-white hover:text-gray-200 hover:bg-opacity-80 transition-colors duration-200 relative"
          >
            <Bell className="h-6 w-6" />
            <span className="text-xs mt-1 font-medium">Alerts</span>
            {notifications > 0 && (
              <span className="absolute top-2 right-1/4 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center font-semibold">
                {notifications}
              </span>
            )}
          </button>
          <Link
            to="/SigninandLogin"
            className="flex flex-col items-center justify-center text-white hover:text-gray-200 hover:bg-opacity-80 transition-colors duration-200"
          >
            <User className="h-6 w-6" />
            <span className="text-xs mt-1 font-medium">Sign In</span>
          </Link>
        </div>
      </nav>
    </>
  );
}
