import React, { useState } from "react";
import {
  CheckCircle,
  Send,
  Phone,
  Mail,
  MapPin,
  AlertCircle,
} from "lucide-react";

export default function TempleContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    templeName: "",
    templeEmail: "",
    templePhone: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^\d{10}$/.test(formData.mobile)) {
      newErrors.mobile = "Mobile must be 10 digits";
    }

    if (!formData.templeName.trim()) {
      newErrors.templeName = "Temple name is required";
    }

    if (!formData.templeEmail.trim()) {
      newErrors.templeEmail = "Temple email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.templeEmail)) {
      newErrors.templeEmail = "Invalid email format";
    }

    if (
      formData.templePhone &&
      !/^\d{10,15}$/.test(formData.templePhone.replace(/[\s-]/g, ""))
    ) {
      newErrors.templePhone = "Invalid phone number";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleSubmit = async () => {
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log("Form Submitted:", formData);
    setIsSubmitted(true);
    setIsSubmitting(false);

    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        mobile: "",
        templeName: "",
        templeEmail: "",
        templePhone: "",
        message: "",
      });
      setIsSubmitted(false);
    }, 3000);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && e.target.tagName !== "TEXTAREA") {
      e.preventDefault();
      handleSubmit();
    }
  };

  if (isSubmitted) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 px-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8 text-center">
          <div className="flex justify-center mb-4">
            <CheckCircle className="w-20 h-20 text-green-500" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-3">Thank You!</h2>
          <p className="text-gray-600 mb-2">
            Your inquiry has been submitted successfully.
          </p>
          <p className="text-sm text-gray-500">
            We will contact you shortly at {formData.email}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full mb-4">
            <MapPin className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Contact US</h1>
        </div>
        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Decorative Header Bar */}
          <div className="h-2 bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500"></div>

          <div className="p-8 md:p-10">
            <div className="space-y-6" onKeyPress={handleKeyPress}>
              {/* Personal Information Section */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-2">
                    <span className="text-orange-600 font-bold">1</span>
                  </div>
                  Personal Information
                </h3>

                <div className="grid md:grid-cols-2 gap-5">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border ${
                        errors.name ? "border-red-500" : "border-gray-300"
                      } rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition`}
                      placeholder="Enter your full name"
                    />
                    {errors.name && (
                      <p className="mt-1 text-sm text-red-500 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {errors.name}
                      </p>
                    )}
                  </div>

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
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full pl-11 pr-4 py-3 border ${
                          errors.email ? "border-red-500" : "border-gray-300"
                        } rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition`}
                        placeholder="you@example.com"
                      />
                    </div>
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-500 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Mobile */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Mobile Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        name="mobile"
                        value={formData.mobile}
                        onChange={handleChange}
                        maxLength="10"
                        className={`w-full pl-11 pr-4 py-3 border ${
                          errors.mobile ? "border-red-500" : "border-gray-300"
                        } rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition`}
                        placeholder="10-digit mobile number"
                      />
                    </div>
                    {errors.mobile && (
                      <p className="mt-1 text-sm text-red-500 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {errors.mobile}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-gray-200"></div>

              {/* Temple Information Section */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                  <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-2">
                    <span className="text-orange-600 font-bold">2</span>
                  </div>
                  Temple Information
                </h3>

                <div className="grid md:grid-cols-2 gap-5">
                  {/* Temple Name */}
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Temple Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="templeName"
                      value={formData.templeName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border ${
                        errors.templeName ? "border-red-500" : "border-gray-300"
                      } rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition`}
                      placeholder="Enter temple name"
                    />
                    {errors.templeName && (
                      <p className="mt-1 text-sm text-red-500 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {errors.templeName}
                      </p>
                    )}
                  </div>

                  {/* Temple Email */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Temple Email <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="email"
                        name="templeEmail"
                        value={formData.templeEmail}
                        onChange={handleChange}
                        className={`w-full pl-11 pr-4 py-3 border ${
                          errors.templeEmail
                            ? "border-red-500"
                            : "border-gray-300"
                        } rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition`}
                        placeholder="temple@example.com"
                      />
                    </div>
                    {errors.templeEmail && (
                      <p className="mt-1 text-sm text-red-500 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {errors.templeEmail}
                      </p>
                    )}
                  </div>

                  {/* Temple Phone */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Temple Phone
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="tel"
                        name="templePhone"
                        value={formData.templePhone}
                        onChange={handleChange}
                        className={`w-full pl-11 pr-4 py-3 border ${
                          errors.templePhone
                            ? "border-red-500"
                            : "border-gray-300"
                        } rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition`}
                        placeholder="Temple contact number"
                      />
                    </div>
                    {errors.templePhone && (
                      <p className="mt-1 text-sm text-red-500 flex items-center">
                        <AlertCircle className="w-4 h-4 mr-1" />
                        {errors.templePhone}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="4"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent transition resize-none"
                  placeholder="Tell us more about your temple, special events, or any specific requirements..."
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className={`w-full py-4 px-6 text-white font-semibold rounded-lg shadow-lg transition-all duration-300 flex items-center justify-center ${
                    isSubmitting
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 transform hover:scale-[1.02]"
                  }`}
                >
                  {isSubmitting ? (
                    <>
                      <svg
                        className="animate-spin h-5 w-5 mr-3"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                          fill="none"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                      </svg>
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5 mr-2" />
                      Submit Registration
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-8 bg-white rounded-xl shadow-md p-6">
          <div className="text-center mb-4">
            <p className="text-gray-700 font-medium mb-1">
              Need help? We're here for you!
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 text-sm">
            {/* Email */}
            <div className="flex items-center gap-2">
              <Mail className="w-5 h-5 text-orange-500" />
              <span className="text-gray-600">Email:</span>
              <a
                href="mailto:support@bookseva.com"
                className="text-orange-600 hover:text-orange-700 hover:underline font-medium transition"
              >
                support@bookseva.com
              </a>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-6 bg-gray-300"></div>

            {/* Enquiry */}
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-orange-500" />
              <span className="text-gray-600">Enquiry:</span>
              <a
                href="tel:+919446002311"
                className="text-gray-800 hover:text-orange-600 font-medium transition"
              >
                +91 9446002311
              </a>
            </div>

            {/* Divider */}
            <div className="hidden md:block w-px h-6 bg-gray-300"></div>

            {/* Support */}
            <div className="flex items-center gap-2">
              <Phone className="w-5 h-5 text-orange-500" />
              <span className="text-gray-600">Support:</span>
              <a
                href="tel:+919446168155"
                className="text-gray-800 hover:text-orange-600 font-medium transition"
              >
                +91 9446168155
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
