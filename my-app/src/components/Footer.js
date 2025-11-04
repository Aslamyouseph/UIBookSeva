import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full relative bg-orange-400">
      {/* Decorative Top Wave */}
      <div className="absolute top-0 left-0 right-0 -translate-y-full">
        <svg
          className="w-full h-16 sm:h-24"
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          fill="#fb923c"
        >
          <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"></path>
        </svg>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About Section */}
          <div>
            <div className="flex items-center mb-6">
              <a href="/">
                <div className="w-10 h-10 rounded bg-white flex items-center justify-center">
                  <img
                    src="../assets/BookSevaLogo.jpg"
                    alt="BookSeva Logo"
                    className="w-10 h-10 rounded"
                  />
                </div>
              </a>
              <h3 className="ml-3 text-xl font-bold text-white">BookSeva</h3>
            </div>
            <p className="text-orange-50 text-sm leading-relaxed mb-4">
              Innovative app that connects devotees and temples like never
              before. Our mission is to create a platform that makes it easy for
              devotees to book Seva/Pooja services, stay connected with their
              local temples, and deepen their spiritual practice.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="bg-white hover:bg-orange-100 p-2 rounded-full transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <Facebook className="w-5 h-5 text-orange-500" />
              </a>
              <a
                href="#"
                className="bg-white hover:bg-orange-100 p-2 rounded-full transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <Twitter className="w-5 h-5 text-orange-500" />
              </a>
              <a
                href="#"
                className="bg-white hover:bg-orange-100 p-2 rounded-full transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <Instagram className="w-5 h-5 text-orange-500" />
              </a>
              <a
                href="#"
                className="bg-white hover:bg-orange-100 p-2 rounded-full transition-all duration-200 shadow-md hover:shadow-lg"
              >
                <Youtube className="w-5 h-5 text-orange-500" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#home"
                  className="text-orange-50 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-white mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-orange-50 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-white mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-orange-50 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-white mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Notifications
                </a>
              </li>
              <li>
                <a
                  href="#events"
                  className="text-orange-50 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-white mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Events
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-orange-50 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-white mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Our Services</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="#darshan"
                  className="text-orange-50 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-white mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Darshan
                </a>
              </li>
              <li>
                <a
                  href="#pooja"
                  className="text-orange-50 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-white mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Pooja Services
                </a>
              </li>
              <li>
                <a
                  href="#marriage"
                  className="text-orange-50 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-white mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Marriage Ceremonies
                </a>
              </li>
              <li>
                <a
                  href="#prashad"
                  className="text-orange-50 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-white mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Prashad
                </a>
              </li>
              <li>
                <a
                  href="#bhoomi"
                  className="text-orange-50 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-white mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Bhoomi Pooja
                </a>
              </li>
              <li>
                <a
                  href="#car"
                  className="text-orange-50 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-white mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Car Pooja
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Info</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                <span className="text-orange-50 text-sm leading-relaxed">
                  123 Temple Street,
                  <br />
                  Spiritual City, 560001
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                <div className="text-orange-50 text-sm">
                  <a
                    href="tel:+919447018699"
                    className="hover:text-white transition-colors"
                  >
                    +91 9447018699
                  </a>
                  <br />
                  <a
                    href="tel:+919446002311"
                    className="hover:text-white transition-colors"
                  >
                    +91 9446002311
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:support@bookseva.com"
                  className="text-orange-50 text-sm hover:text-white transition-colors"
                >
                  support@bookseva.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-white flex-shrink-0 mt-0.5" />
                <span className="text-orange-50 text-sm leading-relaxed">
                  Mon - Sun
                  <br />
                  5:00 AM - 9:00 PM
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-orange-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-orange-50 text-sm text-center md:text-left">
              © 2023 BookSeva. All rights reserved. Made with devotion.
            </p>
            <div className="flex gap-6">
              <a
                href="/PrivacyRefundPolicy"
                className="text-orange-50 hover:text-white text-sm transition-colors duration-200"
              >
                Privacy Policy
              </a>
              <a
                href="/TermsandConditions"
                className="text-orange-50 hover:text-white text-sm transition-colors duration-200"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
