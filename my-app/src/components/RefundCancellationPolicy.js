import React from "react";
import {
  XCircle,
  AlertTriangle,
  CheckCircle,
  Phone,
  Mail,
  Shield,
  Info,
} from "lucide-react";

export default function ReturnCancellationPolicy() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-amber-50">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-r from-red-500 via-orange-500 to-amber-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white opacity-10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 py-16 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white bg-opacity-20 backdrop-blur-sm rounded-full mb-6">
            <XCircle className="w-10 h-10" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Return & Cancellation Policy
          </h1>
          <p className="text-lg md:text-xl text-white text-opacity-90 max-w-2xl mx-auto">
            Understanding our booking commitments and policies
          </p>
        </div>
      </div>
      <br />
      <br />
      <br />

      {/* Important Notice Banner */}
      <div className="max-w-6xl mx-auto px-4 -mt-8">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-2 border-red-200">
          <div className="bg-gradient-to-r from-red-500 to-orange-500 px-6 py-4">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-6 h-6 text-white" />
              <h3 className="text-xl font-bold text-white">
                Important Policy Notice
              </h3>
            </div>
          </div>
          <div className="p-6 bg-red-50">
            <p className="text-lg font-semibold text-gray-900 text-center">
              Once a booking has been confirmed, there is{" "}
              <span className="text-red-600">NO CANCELLATION OR REFUND</span>{" "}
              available.
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Policy Explanation */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-10 mb-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-amber-500 rounded-xl flex items-center justify-center flex-shrink-0">
              <Info className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">
                Our Commitment
              </h2>
              <div className="h-1 w-24 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full"></div>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed">
              At <span className="font-semibold text-orange-600">BookSeva</span>
              , we understand that sometimes plans change and you may need to
              cancel a Seva/Pooja service that you have booked. However, please
              note that once a booking has been confirmed, there is no
              cancellation or refund available.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              We take our commitment to our partner temples and their spiritual
              practices seriously, and once a Seva/Pooja service is booked, it
              cannot be cancelled or refunded. This policy ensures that we can
              maintain the integrity and continuity of the temple's worship
              services and offerings, and that devotees can have confidence in
              the services they have booked.
            </p>

            <div className="bg-amber-50 border-l-4 border-amber-500 p-6 rounded-r-lg">
              <p className="text-gray-800 leading-relaxed">
                We encourage devotees to{" "}
                <strong>carefully consider their plans</strong> before booking a
                Seva/Pooja service through BookSeva. If you have any questions
                or concerns, please feel free to reach out to our customer
                support team, who will be happy to assist you in any way
                possible.
              </p>
            </div>

            <p className="text-lg text-gray-700 leading-relaxed">
              Thank you for your understanding, and we look forward to serving
              you and your spiritual needs through the BookSeva app.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
