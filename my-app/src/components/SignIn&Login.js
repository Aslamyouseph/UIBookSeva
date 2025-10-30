import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  Mail,
  Phone,
  User,
  MapPin,
  CheckCircle,
  ArrowRight,
  LogIn,
} from "lucide-react";

export default function AuthPages() {
  const [currentPage, setCurrentPage] = useState("login"); // 'login' or 'signin'
  const [loginData, setLoginData] = useState({ emailOrMobile: "" });
  const [signInData, setSignInData] = useState({
    name: "",
    mobile: "",
    whatsapp: "",
    email: "",
    address: "",
    sameAsMobile: false,
    acceptTerms: false,
  });
  const [errors, setErrors] = useState({});

  // Handle Login
  const handleLoginChange = (e) => {
    setLoginData({ emailOrMobile: e.target.value });
    if (errors.emailOrMobile) {
      setErrors({ ...errors, emailOrMobile: "" });
    }
  };

  const handleLoginSubmit = () => {
    const newErrors = {};
    if (!loginData.emailOrMobile.trim()) {
      newErrors.emailOrMobile = "Email or mobile number is required";
    }
    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Login Data:", loginData);
      alert("Login successful!");
    }
  };

  // Handle Sign In
  const handleSignInChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "sameAsMobile" && checked) {
      setSignInData({
        ...signInData,
        [name]: checked,
        whatsapp: signInData.mobile,
      });
    } else {
      setSignInData({
        ...signInData,
        [name]: type === "checkbox" ? checked : value,
      });
    }

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const validateSignIn = () => {
    const newErrors = {};

    if (!signInData.name.trim()) newErrors.name = "Name is required";
    if (!signInData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^\d{10}$/.test(signInData.mobile)) {
      newErrors.mobile = "Mobile must be 10 digits";
    }
    if (!signInData.sameAsMobile && !signInData.whatsapp.trim()) {
      newErrors.whatsapp = "WhatsApp number is required";
    } else if (
      !signInData.sameAsMobile &&
      !/^\d{10}$/.test(signInData.whatsapp)
    ) {
      newErrors.whatsapp = "WhatsApp must be 10 digits";
    }
    if (!signInData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(signInData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!signInData.address.trim()) newErrors.address = "Address is required";
    if (!signInData.acceptTerms)
      newErrors.acceptTerms = "You must accept the terms and conditions";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSignInSubmit = () => {
    if (validateSignIn()) {
      console.log("Sign In Data:", signInData);
      alert("Registration successful!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 py-12 px-4">
      <div className="max-w-md mx-auto">
        {/* Page Toggle */}
        <div className="bg-white rounded-2xl shadow-lg p-2 mb-8 flex gap-2">
          <button
            onClick={() => setCurrentPage("login")}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
              currentPage === "login"
                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Login
          </button>
          <button
            onClick={() => setCurrentPage("signin")}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
              currentPage === "signin"
                ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Login Page */}
        {currentPage === "login" && (
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500"></div>

            <div className="p-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mb-4">
                  <LogIn className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  Welcome Back
                </h2>
                <p className="text-gray-600">
                  Login to continue your spiritual journey
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email or Mobile Number{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={loginData.emailOrMobile}
                      onChange={handleLoginChange}
                      className={`w-full pl-11 pr-4 py-3 border ${
                        errors.emailOrMobile
                          ? "border-red-500"
                          : "border-gray-300"
                      } rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition`}
                      placeholder="Enter email or mobile number"
                    />
                  </div>
                  {errors.emailOrMobile && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.emailOrMobile}
                    </p>
                  )}
                </div>

                <button
                  onClick={handleLoginSubmit}
                  className="w-full py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-lg shadow-lg hover:from-orange-600 hover:to-amber-600 transform hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                >
                  Login
                  <ArrowRight className="w-5 h-5" />
                </button>

                <p className="text-center text-sm text-gray-600">
                  Don't have an account?{" "}
                  <button
                    onClick={() => setCurrentPage("signin")}
                    className="text-orange-600 font-semibold hover:underline"
                  >
                    Sign Up
                  </button>
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Sign In Page */}
        {currentPage === "signin" && (
          <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500"></div>

            <div className="p-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mb-4">
                  <User className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                  Create Account
                </h2>
                <p className="text-gray-600">Join our spiritual community</p>
              </div>

              <div className="space-y-5">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="name"
                      value={signInData.name}
                      onChange={handleSignInChange}
                      className={`w-full pl-11 pr-4 py-3 border ${
                        errors.name ? "border-red-500" : "border-gray-300"
                      } rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition`}
                      placeholder="Enter your full name"
                    />
                  </div>
                  {errors.name && (
                    <p className="mt-1 text-sm text-red-500">{errors.name}</p>
                  )}
                </div>

                {/* Mobile */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      name="mobile"
                      value={signInData.mobile}
                      onChange={handleSignInChange}
                      maxLength="10"
                      className={`w-full pl-11 pr-4 py-3 border ${
                        errors.mobile ? "border-red-500" : "border-gray-300"
                      } rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition`}
                      placeholder="10-digit mobile number"
                    />
                  </div>
                  {errors.mobile && (
                    <p className="mt-1 text-sm text-red-500">{errors.mobile}</p>
                  )}
                </div>

                {/* WhatsApp Checkbox */}
                <div className="bg-orange-50 border border-orange-200 rounded-lg p-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="sameAsMobile"
                      checked={signInData.sameAsMobile}
                      onChange={handleSignInChange}
                      className="mt-1 w-5 h-5 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                    />
                    <span className="text-sm text-gray-700 font-medium">
                      WhatsApp number is same as mobile number
                    </span>
                  </label>
                </div>

                {/* WhatsApp Number */}
                {!signInData.sameAsMobile && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      WhatsApp Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        name="whatsapp"
                        value={signInData.whatsapp}
                        onChange={handleSignInChange}
                        maxLength="10"
                        className={`w-full pl-11 pr-4 py-3 border ${
                          errors.whatsapp ? "border-red-500" : "border-gray-300"
                        } rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition`}
                        placeholder="10-digit WhatsApp number"
                      />
                    </div>
                    {errors.whatsapp && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.whatsapp}
                      </p>
                    )}
                  </div>
                )}

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="email"
                      name="email"
                      value={signInData.email}
                      onChange={handleSignInChange}
                      className={`w-full pl-11 pr-4 py-3 border ${
                        errors.email ? "border-red-500" : "border-gray-300"
                      } rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition`}
                      placeholder="you@example.com"
                    />
                  </div>
                  {errors.email && (
                    <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                  )}
                </div>

                {/* Address */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Address <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                    <textarea
                      name="address"
                      value={signInData.address}
                      onChange={handleSignInChange}
                      rows="3"
                      className={`w-full pl-11 pr-4 py-3 border ${
                        errors.address ? "border-red-500" : "border-gray-300"
                      } rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition resize-none`}
                      placeholder="Enter your complete address"
                    ></textarea>
                  </div>
                  {errors.address && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.address}
                    </p>
                  )}
                </div>

                {/* Terms & Conditions */}
                <div
                  className={`border ${
                    errors.acceptTerms ? "border-red-500" : "border-gray-300"
                  } rounded-lg p-4`}
                >
                  <label className="flex items-start gap-3 cursor-pointer mb-3">
                    <input
                      type="checkbox"
                      name="acceptTerms"
                      checked={signInData.acceptTerms}
                      onChange={handleSignInChange}
                      className="mt-1 w-5 h-5 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                    />
                    <span className="text-sm text-gray-700">
                      I accept the{" "}
                      <Link
                        to="/TermsandConditions"
                        className="text-orange-600 font-semibold hover:underline"
                      >
                        Terms and Conditions
                      </Link>
                    </span>
                  </label>
                  {errors.acceptTerms && (
                    <p className="text-sm text-red-500 ml-8">
                      {errors.acceptTerms}
                    </p>
                  )}

                  <div className="ml-8 space-y-1 text-sm">
                    <Link
                      to="/RefundCancellationPolicy"
                      className="block text-orange-600 hover:underline"
                    >
                      Refund & Cancellation Policy
                    </Link>
                    <Link
                      to="/PrivacyRefundPolicy"
                      className="block text-orange-600 hover:underline"
                    >
                      Privacy & Refund Policy
                    </Link>
                  </div>
                </div>

                <button
                  onClick={handleSignInSubmit}
                  className="w-full py-4 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-semibold rounded-lg shadow-lg hover:from-orange-600 hover:to-amber-600 transform hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
                >
                  Create Account
                  <CheckCircle className="w-5 h-5" />
                </button>

                <p className="text-center text-sm text-gray-600">
                  Already have an account?{" "}
                  <button
                    onClick={() => setCurrentPage("login")}
                    className="text-orange-600 font-semibold hover:underline"
                  >
                    Login
                  </button>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
