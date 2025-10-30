import React from "react";
import {
  Heart,
  Users,
  Smartphone,
  Shield,
  Sparkles,
  Globe,
  Target,
  Zap,
} from "lucide-react";

export default function AboutUsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-amber-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 py-20 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white bg-opacity-20 backdrop-blur-sm rounded-full mb-6">
            <Heart className="w-10 h-10" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4">About Us</h1>
          <p className="text-xl md:text-2xl text-white text-opacity-90 max-w-3xl mx-auto">
            Connecting devotees and temples through innovative technology
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-16">
        {/* Introduction */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 mb-12">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                Welcome to BookSeva
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"></div>
            </div>
          </div>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Welcome to{" "}
            <span className="font-semibold text-orange-600">BookSeva</span>, the
            innovative app that connects devotees and temples like never before.
            Our mission is to create a platform that makes it easy for devotees
            to book Seva/Pooja services, stay connected with their local
            temples, and deepen their spiritual practice.
          </p>

          <p className="text-lg text-gray-700 leading-relaxed">
            BookSeva is powered by{" "}
            <span className="font-semibold text-orange-600">
              InIT Solutions Private Limited
            </span>
            , a leading software development company with a track record of
            excellence in delivering technology solutions for businesses across
            various industries. Our team of skilled developers, designers, and
            project managers have worked tirelessly to create an app that is
            easy to use, reliable, and secure.
          </p>
        </div>

        {/* Mission & Vision Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Our Belief */}
          <div className="bg-gradient-to-br from-orange-50 to-amber-50 rounded-2xl p-8 border border-orange-200">
            <div className="w-14 h-14 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center mb-4">
              <Target className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Our Belief
            </h3>
            <p className="text-gray-700 leading-relaxed">
              At BookSeva, we believe that technology can play a vital role in
              enabling spiritual connections and strengthening the bonds between
              devotees and their temples. That's why our app offers a range of
              features designed to enhance your spiritual experience.
            </p>
          </div>

          {/* Our Approach */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-200">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center mb-4">
              <Users className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Our Approach
            </h3>
            <p className="text-gray-700 leading-relaxed">
              We understand that every temple is unique, with its own
              traditions, customs, and practices. That's why we have worked
              closely with temple administrators to ensure that BookSeva is
              flexible and customizable to meet each temple's specific needs.
            </p>
          </div>
        </div>

        {/* Powered By Section */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-white rounded-2xl shadow-lg p-8">
            <p className="text-gray-600 mb-3">Powered by</p>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              InIT Solutions Private Limited
            </h3>
            <div className="flex items-center justify-center gap-2 text-orange-600">
              <Globe className="w-5 h-5" />
              <a
                href="https://initsolutions.in"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium hover:underline"
              >
                initsolutions.in
              </a>
            </div>
            <p className="text-sm text-gray-500 mt-4 max-w-md">
              Leading software development company delivering excellence in
              technology solutions across various industries
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
