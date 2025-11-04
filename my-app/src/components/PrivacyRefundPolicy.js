import React, { useState } from "react";
import {
  Shield,
  RefreshCw,
  Lock,
  CreditCard,
  Users,
  Globe,
  Cookie,
  Calendar,
  Mail,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

export default function PrivacyRefundPolicy() {
  const [expandedSection, setExpandedSection] = useState(null);

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-amber-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 py-16 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white bg-opacity-20 backdrop-blur-sm rounded-full mb-6">
            <Shield className="w-10 h-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Privacy & Refund Policy
          </h1>
          <p className="text-lg md:text-xl text-white text-opacity-90 max-w-2xl mx-auto">
            Your trust and security are our top priorities
          </p>
        </div>
      </div>
      <br />
      <br />
      <br />

      {/* Quick Navigation */}
      <div className="max-w-6xl mx-auto px-4 -mt-8">
        <div className="bg-white rounded-2xl shadow-xl p-6">
          <div className="grid md:grid-cols-2 gap-4">
            <a
              href="#refund"
              className="flex items-center gap-3 p-4 bg-orange-50 rounded-xl hover:bg-orange-100 transition"
            >
              <RefreshCw className="w-6 h-6 text-orange-600" />
              <div>
                <h3 className="font-semibold text-gray-900">Refund Policy</h3>
                <p className="text-sm text-gray-600">
                  Cancellation & refund terms
                </p>
              </div>
            </a>
            <a
              href="#privacy"
              className="flex items-center gap-3 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition"
            >
              <Lock className="w-6 h-6 text-blue-600" />
              <div>
                <h3 className="font-semibold text-gray-900">Privacy Policy</h3>
                <p className="text-sm text-gray-600">
                  How we protect your data
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Refund Policy Section */}
        <div id="refund" className="mb-12 scroll-mt-20">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <RefreshCw className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white">
                    Refund Policy
                  </h2>
                  <p className="text-white text-opacity-90 text-sm">
                    Understand our cancellation terms
                  </p>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-10">
              <div className="prose max-w-none">
                <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg mb-6">
                  <p className="text-gray-800 leading-relaxed">
                    As you are aware,{" "}
                    <strong>
                      none of the services availed on this App are eligible for
                      refund
                    </strong>
                    . However, in case you require to cancel any of the booking
                    due to some unavoidable circumstances, please reach us on
                    the given mail ID or contact temple administration.
                  </p>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Mail className="w-5 h-5 text-orange-600" />
                    Contact for Cancellations
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-700">
                          Email Support
                        </p>
                        <a
                          href="mailto:support@bookseva.com"
                          className="text-orange-600 hover:underline font-medium"
                        >
                          support@bookseva.com
                        </a>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mt-2"></div>
                      <div>
                        <p className="text-sm font-medium text-gray-700">
                          Alternative
                        </p>
                        <p className="text-gray-600 text-sm">
                          Contact temple administration directly
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Privacy Policy Section */}
        <div id="privacy" className="scroll-mt-20">
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-indigo-500 p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white bg-opacity-20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Lock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white">
                    Privacy Policy
                  </h2>
                  <p className="text-white text-opacity-90 text-sm">
                    How we collect, use, and protect your information
                  </p>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-10 space-y-6">
              {/* Section 1 */}
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleSection("section1")}
                  className="w-full flex items-center justify-between p-6 bg-gray-50 hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-3">
                    <Users className="w-6 h-6 text-blue-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      What Do We Do With Your Information?
                    </h3>
                  </div>
                  {expandedSection === "section1" ? (
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
                </button>
                {expandedSection === "section1" && (
                  <div className="p-6 bg-white">
                    <p className="text-gray-700 leading-relaxed">
                      When you book something from our App, as part of the
                      booking process, we collect the personal information you
                      give us such as your{" "}
                      <strong>
                        name, phone number, address and email address
                      </strong>
                      . We use your Personal information for providing and
                      improving the App.
                    </p>
                  </div>
                )}
              </div>

              {/* Section 2 */}
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleSection("section2")}
                  className="w-full flex items-center justify-between p-6 bg-gray-50 hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-3">
                    <Shield className="w-6 h-6 text-green-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Consent
                    </h3>
                  </div>
                  {expandedSection === "section2" ? (
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
                </button>
                {expandedSection === "section2" && (
                  <div className="p-6 bg-white">
                    <p className="text-gray-700 leading-relaxed mb-3">
                      <strong>How do you get my consent?</strong>
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      When you provide us with personal information to complete
                      a booking, we imply that you consent to our collecting it
                      and using it for that specific reason only.
                    </p>
                  </div>
                )}
              </div>

              {/* Section 3 */}
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleSection("section3")}
                  className="w-full flex items-center justify-between p-6 bg-gray-50 hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-3">
                    <Globe className="w-6 h-6 text-purple-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Disclosure
                    </h3>
                  </div>
                  {expandedSection === "section3" ? (
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
                </button>
                {expandedSection === "section3" && (
                  <div className="p-6 bg-white">
                    <p className="text-gray-700 leading-relaxed">
                      We may disclose your personal information if we are
                      required by law to do so or if you violate our Terms of
                      Service.
                    </p>
                  </div>
                )}
              </div>

              {/* Section 4 */}
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleSection("section4")}
                  className="w-full flex items-center justify-between p-6 bg-gray-50 hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-6 h-6 text-orange-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Payment
                    </h3>
                  </div>
                  {expandedSection === "section4" ? (
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
                </button>
                {expandedSection === "section4" && (
                  <div className="p-6 bg-white space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                      We use <strong>Razorpay</strong> for processing payments.
                      We/Razorpay do not store your card data on their servers.
                      The data is encrypted through the Payment Card Industry
                      Data Security Standard (PCI-DSS) when processing payment.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      Your purchase transaction data is only used as long as is
                      necessary to complete your purchase transaction. After
                      that is complete, your purchase transaction information is
                      not saved.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      Our payment gateway adheres to the standards set by
                      PCI-DSS as managed by the PCI Security Standards Council,
                      which is a joint effort of brands like Visa, MasterCard,
                      American Express and Discover.
                    </p>
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm text-gray-700">
                        For more information, read Razorpay's terms and
                        conditions at{" "}
                        <a
                          href="https://razorpay.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 hover:underline font-medium"
                        >
                          https://razorpay.com
                        </a>
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Section 5 */}
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleSection("section5")}
                  className="w-full flex items-center justify-between p-6 bg-gray-50 hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-3">
                    <Globe className="w-6 h-6 text-indigo-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Third-Party Services
                    </h3>
                  </div>
                  {expandedSection === "section5" ? (
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
                </button>
                {expandedSection === "section5" && (
                  <div className="p-6 bg-white space-y-4">
                    <p className="text-gray-700 leading-relaxed">
                      In general, the third-party providers used by us will only
                      collect, use and disclose your information to the extent
                      necessary to allow them to perform the services they
                      provide to us.
                    </p>
                    <p className="text-gray-700 leading-relaxed">
                      However, certain third-party service providers, such as
                      payment gateways and other payment transaction processors,
                      have their own privacy policies in respect to the
                      information we are required to provide to them for your
                      purchase-related transactions.
                    </p>
                    <div className="bg-amber-50 border-l-4 border-amber-500 p-4 rounded-r-lg">
                      <p className="text-sm font-medium text-gray-800 mb-2">
                        Links
                      </p>
                      <p className="text-sm text-gray-700">
                        When you click on links on our store, they may direct
                        you away from our site. We are not responsible for the
                        privacy practices of other sites and encourage you to
                        read their privacy statements.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Section 6 */}
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleSection("section6")}
                  className="w-full flex items-center justify-between p-6 bg-gray-50 hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-3">
                    <Lock className="w-6 h-6 text-red-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Security
                    </h3>
                  </div>
                  {expandedSection === "section6" ? (
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
                </button>
                {expandedSection === "section6" && (
                  <div className="p-6 bg-white">
                    <p className="text-gray-700 leading-relaxed">
                      To protect your personal information, we take reasonable
                      precautions and follow industry best practices to make
                      sure it is not inappropriately lost, misused, accessed,
                      disclosed, altered or destroyed.
                    </p>
                  </div>
                )}
              </div>

              {/* Section 7 */}
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleSection("section7")}
                  className="w-full flex items-center justify-between p-6 bg-gray-50 hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-3">
                    <Cookie className="w-6 h-6 text-yellow-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Cookies
                    </h3>
                  </div>
                  {expandedSection === "section7" ? (
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
                </button>
                {expandedSection === "section7" && (
                  <div className="p-6 bg-white">
                    <p className="text-gray-700 leading-relaxed">
                      We use cookies to maintain session of your user. It is not
                      used to personally identify you on other websites.
                    </p>
                  </div>
                )}
              </div>

              {/* Section 8 */}
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleSection("section8")}
                  className="w-full flex items-center justify-between p-6 bg-gray-50 hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-3">
                    <Calendar className="w-6 h-6 text-teal-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Age of Consent
                    </h3>
                  </div>
                  {expandedSection === "section8" ? (
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
                </button>
                {expandedSection === "section8" && (
                  <div className="p-6 bg-white">
                    <p className="text-gray-700 leading-relaxed">
                      By using this site, you represent that you are at least
                      the age of majority in your state or province of
                      residence, or that you are the age of majority in your
                      state or province of residence and you have given us your
                      consent to allow any of your minor dependents to use this
                      site.
                    </p>
                  </div>
                )}
              </div>

              {/* Section 9 */}
              <div className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  onClick={() => toggleSection("section9")}
                  className="w-full flex items-center justify-between p-6 bg-gray-50 hover:bg-gray-100 transition"
                >
                  <div className="flex items-center gap-3">
                    <RefreshCw className="w-6 h-6 text-pink-600" />
                    <h3 className="text-lg font-semibold text-gray-900">
                      Changes to This Privacy Policy
                    </h3>
                  </div>
                  {expandedSection === "section9" ? (
                    <ChevronUp className="w-5 h-5 text-gray-600" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600" />
                  )}
                </button>
                {expandedSection === "section9" && (
                  <div className="p-6 bg-white">
                    <p className="text-gray-700 leading-relaxed">
                      We reserve the right to modify this privacy policy at any
                      time, so please review it frequently. Changes and
                      clarifications will take effect immediately upon their
                      posting on the website. If we make material changes to
                      this policy, we will notify you here that it has been
                      updated, so that you are aware of what information we
                      collect, how we use it, and under what circumstances, if
                      any, we use and/or disclose it.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mt-12 bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl shadow-xl p-8 text-white text-center">
          <Mail className="w-12 h-12 mx-auto mb-4" />
          <h3 className="text-2xl font-bold mb-3">
            Questions and Contact Information
          </h3>
          <p className="text-white text-opacity-90 mb-4">
            If you have any query, please contact temple at:
          </p>
          <a
            href="mailto:support@bookseva.com"
            className="inline-block px-8 py-3 bg-white text-orange-600 font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            support@bookseva.com
          </a>
        </div>
      </div>
    </div>
  );
}
