import React, { useState } from "react";
import {
  FileText,
  ChevronDown,
  ChevronUp,
  AlertCircle,
  Bell,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export default function TermsAndConditions() {
  const [expandedSection, setExpandedSection] = useState(null);

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  const sections = [
    { id: 1, title: "Acceptance of Terms", color: "blue" },
    { id: 2, title: "Modifications of Terms", color: "purple" },
    { id: 3, title: "Privacy Policy", color: "green" },
    { id: 4, title: "Limited User", color: "orange" },
    {
      id: 5,
      title: "Disclaimer of Warranties / Limitation of Liability",
      color: "red",
    },
    {
      id: 6,
      title: "Links to Third Party Sites",
      color: "indigo",
    },
    {
      id: 7,
      title: "Prohibition Against Unlawful Use",
      color: "pink",
    },
    {
      id: 8,
      title: "Use of Communication Services",
      color: "teal",
    },
    {
      id: 9,
      title: "Termination/Access Restriction",
      color: "gray",
    },
    { id: 10, title: "Fees Payment", color: "yellow" },
    {
      id: 11,
      title: "User's Obligations and User Account",
      color: "cyan",
    },
    { id: 12, title: "Breach", color: "red" },
    { id: 13, title: "Proprietary Rights", color: "violet" },
    { id: 14, title: "Relationship", color: "emerald" },
    { id: 15, title: "Headings", color: "slate" },
    {
      id: 16,
      title: "Interpretation of Number and Genders",
      color: "amber",
    },
    { id: 17, title: "Indemnification", color: "rose" },
    { id: 18, title: "Severability", color: "lime" },
    {
      id: 19,
      title: "Termination of Agreement and Services",
      color: "fuchsia",
    },
    { id: 20, title: "Notices", color: "sky" },
    { id: 21, title: "Governing Law", color: "stone" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-amber-50">
      <div className="relative bg-gradient-to-r from-red-500 via-orange-500 to-amber-500 text-white overflow-hidden">
        {/* Subtle overlay for depth */}
        <div className="absolute inset-0 bg-black opacity-10"></div>

        {/* Light blurred circles for visual texture */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 py-16 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white bg-opacity-20 backdrop-blur-sm rounded-full mb-6">
            <FileText className="w-10 h-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Terms and Conditions
          </h1>
          <p className="text-lg md:text-xl text-white text-opacity-90 max-w-2xl mx-auto">
            User Agreement for BookSeva Services
          </p>
          <p className="text-sm text-white text-opacity-80 mt-4">
            Last Updated: October 28, 2025
          </p>
        </div>
      </div>

      {/* Important Notice */}
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl p-6 text-white shadow-lg">
          <div className="flex items-start gap-4">
            <AlertCircle className="w-8 h-8 flex-shrink-0" />
            <div>
              <h3 className="text-xl font-bold mb-2">Important Notice</h3>
              <p className="text-white text-opacity-90">
                By using BookSeva, you acknowledge and accept all terms and
                conditions outlined below. If you do not agree with any part of
                these terms, you must not use the BookSeva website or mobile
                app.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 pb-12">
        <div className="space-y-4">
          {/* Section 1: Acceptance of Terms */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <button
              onClick={() => toggleSection(1)}
              className="w-full flex items-center justify-between p-6 bg-gradient-to-r transition"
            >
              <div className="flex items-center gap-4">
                <div className="text-left">
                  <h3 className="text-lg font-bold text-gray-900">
                    1. Acceptance of Terms
                  </h3>
                  <p className="text-sm text-gray-600">
                    User Agreement Overview
                  </p>
                </div>
              </div>
              {expandedSection === 1 ? (
                <ChevronUp className="w-6 h-6 text-gray-600" />
              ) : (
                <ChevronDown className="w-6 h-6 text-gray-600" />
              )}
            </button>
            {expandedSection === 1 && (
              <div className="p-6 space-y-4 bg-white border-t">
                <p className="text-gray-700 leading-relaxed">
                  The BookSeva is an internet based entertainment ticketing
                  portal and Mobile App owned and operated by{" "}
                  <strong>INIT SOLUTIONS PRIVATE LIMITED</strong>, a company
                  incorporated under the laws of India.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  This User(s) Agreement ("Agreement") sets out the terms and
                  conditions on which BookSeva shall provide the Services to the
                  User(s) through the Website/Mobile App. In addition to this
                  Agreement and depending on the Services opted for by the
                  User(s), the User(s) shall be required to read and accept the
                  relevant Terms of Service (TOS) that may be in place for such
                  Service on BookSeva of relevant Temples or Devaswoms or under
                  extant law and customs, which may be updated or modified by
                  BookSeva or the Competent Authorities from time to time.
                </p>
                <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded-r-lg">
                  <p className="text-gray-800 font-medium">
                    Use of the BookSeva by the User(s) constitutes an
                    acknowledgement and acceptance of this Agreement and the
                    TOS. If you do not agree with any part of such terms, you
                    must not use the BookSeva.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Section 2: Modifications of Terms */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <button
              onClick={() => toggleSection(2)}
              className="w-full flex items-center justify-between p-6 bg-gradient-to-r transition"
            >
              <div className="flex items-center gap-4">
                <div className="text-left">
                  <h3 className="text-lg font-bold text-gray-900">
                    2. Modifications of Terms
                  </h3>
                  <p className="text-sm text-gray-600">Right to change terms</p>
                </div>
              </div>
              {expandedSection === 2 ? (
                <ChevronUp className="w-6 h-6 text-gray-600" />
              ) : (
                <ChevronDown className="w-6 h-6 text-gray-600" />
              )}
            </button>
            {expandedSection === 2 && (
              <div className="p-6 bg-white border-t">
                <p className="text-gray-700 leading-relaxed">
                  BookSeva reserves the right to change the terms, conditions
                  and notices under which the Services are offered through the
                  Website/Mobile App, including but not limited to the charges
                  for the Services provided through the BookSeva.{" "}
                  <strong>
                    The User(s) shall be responsible for regularly reviewing
                    these terms and conditions.
                  </strong>
                </p>
              </div>
            )}
          </div>

          {/* Section 3: Privacy Policy */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <button
              onClick={() => toggleSection(3)}
              className="w-full flex items-center justify-between p-6 bg-gradient-to-r  transition"
            >
              <div className="flex items-center gap-4">
                <div className="text-left">
                  <h3 className="text-lg font-bold text-gray-900">
                    3. Privacy Policy
                  </h3>
                  <p className="text-sm text-gray-600">
                    Data protection and consent
                  </p>
                </div>
              </div>
              {expandedSection === 3 ? (
                <ChevronUp className="w-6 h-6 text-gray-600" />
              ) : (
                <ChevronDown className="w-6 h-6 text-gray-600" />
              )}
            </button>
            {expandedSection === 3 && (
              <div className="p-6 bg-white border-t">
                <p className="text-gray-700 leading-relaxed">
                  The User(s) hereby consents, expresses and agrees that he/she
                  has read and fully understands the Privacy Policy of BookSeva
                  in respect of the Website, as set out in the Privacy Policy
                  available on the BookSeva website and Mobile App. The User(s)
                  further consents that the terms and contents of such Privacy
                  Policy are acceptable to him/her.
                </p>
              </div>
            )}
          </div>

          {/* Section 4: Limited User */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <button
              onClick={() => toggleSection(4)}
              className="w-full flex items-center justify-between p-6 bg-gradient-to-r  transition"
            >
              <div className="flex items-center gap-4">
                <div className="text-left">
                  <h3 className="text-lg font-bold text-gray-900">
                    4. Limited User
                  </h3>
                  <p className="text-sm text-gray-600">Personal use only</p>
                </div>
              </div>
              {expandedSection === 4 ? (
                <ChevronUp className="w-6 h-6 text-gray-600" />
              ) : (
                <ChevronDown className="w-6 h-6 text-gray-600" />
              )}
            </button>
            {expandedSection === 4 && (
              <div className="p-6 space-y-4 bg-white border-t">
                <p className="text-gray-700 leading-relaxed">
                  The User(s) agrees and undertakes{" "}
                  <strong>not to sell, trade or resell</strong> or exploit for
                  any commercial purposes, any portion of the Service. For the
                  removal of doubt, it is clarified that the BookSeva is not for
                  commercial use but is specifically meant for personal use
                  only.
                </p>
                <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded-r-lg">
                  <p className="text-gray-800">
                    The User(s) further agrees not to modify, copy, distribute,
                    transmit, display, perform, reproduce, publish, license,
                    create derivative works from, transfer, or sell any
                    information, software, products or services obtained from
                    the BookSeva.
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Section 5: Disclaimer of Warranties */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
            <button
              onClick={() => toggleSection(5)}
              className="w-full flex items-center justify-between p-6 bg-gradient-to-r  transition"
            >
              <div className="flex items-center gap-4">
                <div className="text-left">
                  <h3 className="text-lg font-bold text-gray-900">
                    5. Disclaimer of Warranties / Limitation of Liability
                  </h3>
                  <p className="text-sm text-gray-600">
                    Service limitations and responsibilities
                  </p>
                </div>
              </div>
              {expandedSection === 5 ? (
                <ChevronUp className="w-6 h-6 text-gray-600" />
              ) : (
                <ChevronDown className="w-6 h-6 text-gray-600" />
              )}
            </button>
            {expandedSection === 5 && (
              <div className="p-6 space-y-4 bg-white border-t">
                <p className="text-gray-700 leading-relaxed">
                  BookSeva has endeavoured to ensure all information on the
                  website is correct, but BookSeva neither warrants nor makes
                  any representations regarding the quality, accuracy or
                  completeness of any data or information contained; or the
                  effectiveness and conduct of the Poojas by respective Temples
                  or Devaswoms.
                </p>
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <p className="font-semibold text-gray-900 mb-2">
                    Important Points:
                  </p>
                  <ul className="space-y-2 text-sm text-gray-700">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>
                        BookSeva acts only as a booking agent and shall not have
                        liability for service standards
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>
                        No responsibility for delays or non-delivery of pooja
                        prasadam
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>
                        No liability for credit card fraud - user responsibility
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>No cancellations once bookings are confirmed</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 mt-1">•</span>
                      <span>
                        Prices and availability subject to change without notice
                      </span>
                    </li>
                  </ul>
                </div>
                <p className="text-gray-700 leading-relaxed">
                  The maximum liability on part of BookSeva arising under any
                  circumstances, in respect of any services offered on the site,
                  shall be limited to the refund of the total amount received
                  from the User(s) for availing the services less any
                  cancellation, refund or other charges, as may be applicable.
                </p>
              </div>
            )}
          </div>

          {/* Sections 6-21 */}
          {[6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21].map(
            (sectionNum) => {
              const section = sections.find((s) => s.id === sectionNum);

              return (
                <div
                  key={sectionNum}
                  className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200"
                >
                  <button
                    onClick={() => toggleSection(sectionNum)}
                    className={`w-full flex items-center justify-between p-6 bg-gradient-to-r  transition`}
                  >
                    <div className="flex items-center gap-4">
                      <div className="text-left">
                        <h3 className="text-lg font-bold text-gray-900">
                          {sectionNum}. {section.title}
                        </h3>
                        <p className="text-sm text-gray-600">Click to expand</p>
                      </div>
                    </div>
                    {expandedSection === sectionNum ? (
                      <ChevronUp className="w-6 h-6 text-gray-600" />
                    ) : (
                      <ChevronDown className="w-6 h-6 text-gray-600" />
                    )}
                  </button>
                  {expandedSection === sectionNum && (
                    <div className="p-6 bg-white border-t">
                      {sectionNum === 20 && (
                        <div className="space-y-4">
                          <p className="text-gray-700 leading-relaxed">
                            All notices and communications shall be in writing,
                            in English and shall be deemed given if delivered
                            personally or by registered mail or sent via email.
                          </p>
                          <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-6">
                            <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                              <MapPin className="w-5 h-5 text-indigo-600" />
                              Contact Information
                            </h4>
                            <div className="space-y-3 text-sm">
                              <div>
                                <p className="font-medium text-gray-900">
                                  INIT SOLUTIONS PRIVATE LIMITED
                                </p>
                                <p className="text-gray-700">
                                  Door No: 46/2769-F, Second Floor, SA Plaza
                                  <br />
                                  Vivekananda Rd, Vennala
                                  <br />
                                  Kochi, Kerala, India 682028
                                </p>
                              </div>
                              <div className="flex items-center gap-2 text-gray-700">
                                <Phone className="w-4 h-4 text-indigo-600" />
                                <span>+91 9446168155, +91 9446002311</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                      {sectionNum === 21 && (
                        <div className="space-y-4">
                          <p className="text-gray-700 leading-relaxed">
                            This Agreement and each TOS shall be governed by and
                            constructed in accordance with the{" "}
                            <strong>laws of India</strong> and the{" "}
                            <strong>Courts in Kochi</strong> shall have
                            jurisdiction to try any dispute arising out of the
                            issues and the subject matter germane to the above
                            agreement.
                          </p>
                          <div className="bg-stone-50 border-l-4 border-stone-500 p-4 rounded-r-lg">
                            <p className="text-gray-800 font-medium">
                              Jurisdiction: Courts in Kochi, India
                            </p>
                          </div>
                        </div>
                      )}
                      {sectionNum !== 20 && sectionNum !== 21 && (
                        <p className="text-gray-700 leading-relaxed">
                          {section.title} - Full content available in the
                          complete terms document. Please click to review the
                          detailed information for this section.
                        </p>
                      )}
                    </div>
                  )}
                </div>
              );
            }
          )}
        </div>
      </div>
    </div>
  );
}
