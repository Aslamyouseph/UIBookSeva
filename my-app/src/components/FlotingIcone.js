import { useState } from "react";
import { Download, X } from "lucide-react";

export default function FloatingDownloadButton() {
  const [showDownloads, setShowDownloads] = useState(false);

  const toggleDownloads = () => {
    setShowDownloads(!showDownloads);
  };

  const closeDownloads = () => {
    setShowDownloads(false);
  };

  return (
    <>
      {/* Overlay */}
      {showDownloads && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300"
          onClick={closeDownloads}
        />
      )}

      {/* Floating Button Container */}
      <div className="fixed bottom-20 right-6 z-50">
        {/* Download Options Card */}
        {showDownloads && (
          <div className="absolute bottom-20 right-0 w-72 bg-white rounded-2xl shadow-2xl overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
            {/* Header */}
            <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-4 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-bold text-lg">Download Our App</h3>
                  <p className="text-sm text-orange-100">
                    Stay connected spiritually
                  </p>
                </div>
                <button
                  onClick={closeDownloads}
                  className="hover:bg-white hover:bg-opacity-20 p-1 rounded-full transition-colors duration-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Download Buttons */}
            <div className="p-4 space-y-3">
              {/* Android Button */}
              <a
                href="https://play.google.com/store/apps/details?id=com.bookseva.temple&pli=1"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-green-500 hover:bg-green-50 transition-all duration-200 group"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                  </svg>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-xs text-gray-500 font-medium">GET IT ON</p>
                  <p className="text-base font-bold text-gray-900">
                    Google Play
                  </p>
                </div>
              </a>

              {/* iOS Button */}
              <a
                href="https://apps.apple.com/in/app/bookseva/id1536539889"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 group"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-gray-900 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-200">
                  <svg viewBox="0 0 24 24" fill="white" className="w-7 h-7">
                    <path d="M17.05,20.28C16.17,21.23 15.25,22.18 13.98,22.2C12.71,22.23 12.28,21.44 10.83,21.44C9.38,21.44 8.93,22.2 7.68,22.22C6.43,22.25 5.41,21.13 4.53,20.18C2.74,18.25 1.3,14.95 1.3,12.04C1.3,9.13 3.09,7.63 4.96,7.6C6.24,7.58 7.41,8.47 8.18,8.47C8.95,8.47 10.36,7.42 11.91,7.57C12.55,7.6 14.36,7.82 15.55,9.5C15.45,9.56 13.38,10.81 13.4,13.36C13.43,16.37 15.96,17.42 16,17.43C15.97,17.5 15.58,18.89 14.5,20.31C13.57,21.54 12.6,22.76 11.05,22.76C9.5,22.76 9.05,21.91 7.42,21.91C5.79,21.91 5.28,22.79 3.87,22.79C2.46,22.79 1.64,21.65 0.78,20.28C-0.89,17.57 -1.79,13.26 -1.79,9.54C-1.79,4.24 1.24,1.43 4.96,1.43C6.57,1.43 7.87,2.32 8.82,2.32C9.77,2.32 11.2,1.31 12.96,1.31C13.66,1.31 15.47,1.54 16.85,3.09C16.75,3.16 19,4.59 19,7.36C19,10.13 16.45,11.36 16.45,11.36C16.45,11.36 19.54,12.81 19.54,16.31C19.54,19.81 17.05,20.28 17.05,20.28Z" />
                  </svg>
                </div>
                <div className="flex-1 text-left">
                  <p className="text-xs text-gray-500 font-medium">
                    DOWNLOAD ON THE
                  </p>
                  <p className="text-base font-bold text-gray-900">App Store</p>
                </div>
              </a>
            </div>

            {/* Footer */}
            <div className="px-4 pb-4">
              <p className="text-xs text-center text-gray-500">
                Available on Android & iOS devices
              </p>
            </div>
          </div>
        )}

        {/* Main Floating Button */}
        <button
          onClick={toggleDownloads}
          className="relative group bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white p-4 rounded-full shadow-2xl hover:shadow-orange-500/50 transition-all duration-300 transform hover:scale-110 focus:outline-none focus:ring-4 focus:ring-orange-500 focus:ring-opacity-50"
          aria-label="Download App"
        >
          {showDownloads ? (
            <X className="w-6 h-6" />
          ) : (
            <Download className="w-6 h-6" />
          )}

          {/* Pulse Animation */}
          {!showDownloads && (
            <span className="absolute inset-0 rounded-full bg-orange-500 animate-ping opacity-75"></span>
          )}
        </button>

        {/* Tooltip */}
        {!showDownloads && (
          <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            <div className="bg-gray-900 text-white text-xs py-2 px-3 rounded-lg whitespace-nowrap">
              Download App
              <div className="absolute top-full right-4 -mt-1">
                <div className="border-4 border-transparent border-t-gray-900"></div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
