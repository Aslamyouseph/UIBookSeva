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
import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="w-full" style={{ backgroundColor: "#8B7283" }}>
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* About Section */}
          <div>
            <div className="flex items-center mb-6">
              <Link to="/">
                <img
                  src="../assets/BookSevaLogo.jpg"
                  alt="BookSeva Logo"
                  className="w-10 h-10 rounded"
                />
              </Link>
              <h3 className="ml-3 text-xl font-bold text-white">BookSeva</h3>
            </div>
            <p className="text-gray-200 text-sm leading-relaxed mb-4">
              A sacred place of worship and spiritual growth. Join us in our
              journey of devotion, peace, and divine blessings.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded-full transition-all duration-200"
              >
                <Facebook className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded-full transition-all duration-200"
              >
                <Twitter className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded-full transition-all duration-200"
              >
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a
                href="#"
                className="bg-white bg-opacity-20 hover:bg-opacity-30 p-2 rounded-full transition-all duration-200"
              >
                <Youtube className="w-5 h-5 text-white" />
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
                  className="text-gray-200 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-orange-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-gray-200 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-orange-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="text-gray-200 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-orange-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#events"
                  className="text-gray-200 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-orange-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Events
                </a>
              </li>
              <li>
                <a
                  href="#donate"
                  className="text-gray-200 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-orange-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Donate
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-gray-200 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-orange-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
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
                  className="text-gray-200 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-orange-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Darshan
                </a>
              </li>
              <li>
                <a
                  href="#pooja"
                  className="text-gray-200 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-orange-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Pooja Services
                </a>
              </li>
              <li>
                <a
                  href="#marriage"
                  className="text-gray-200 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-orange-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Marriage Ceremonies
                </a>
              </li>
              <li>
                <a
                  href="#prashad"
                  className="text-gray-200 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-orange-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Prashad
                </a>
              </li>
              <li>
                <a
                  href="#bhoomi"
                  className="text-gray-200 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-orange-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
                  Bhoomi Pooja
                </a>
              </li>
              <li>
                <a
                  href="#car"
                  className="text-gray-200 hover:text-white transition-colors duration-200 text-sm flex items-center group"
                >
                  <span className="w-0 group-hover:w-2 h-0.5 bg-orange-400 mr-0 group-hover:mr-2 transition-all duration-200"></span>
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
                <MapPin className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-200 text-sm leading-relaxed">
                  123 Temple Street,
                  <br />
                  Spiritual City, 560001
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <div className="text-gray-200 text-sm">
                  <a
                    href="tel:+911234567890"
                    className="hover:text-white transition-colors"
                  >
                    +91 123 456 7890
                  </a>
                  <br />
                  <a
                    href="tel:+911234567891"
                    className="hover:text-white transition-colors"
                  >
                    +91 123 456 7891
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <a
                  href="mailto:info@temple.com"
                  className="text-gray-200 text-sm hover:text-white transition-colors"
                >
                  info@temple.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <span className="text-gray-200 text-sm leading-relaxed">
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
      <div className="border-t border-white border-opacity-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-200 text-sm text-center md:text-left">
              © 2023 Temple. All rights reserved. Made with devotion.
            </p>
            <div className="flex gap-6">
              <a
                href="#privacy"
                className="text-gray-200 hover:text-white text-sm transition-colors duration-200"
              >
                Privacy Policy
              </a>
              <a
                href="#terms"
                className="text-gray-200 hover:text-white text-sm transition-colors duration-200"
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
