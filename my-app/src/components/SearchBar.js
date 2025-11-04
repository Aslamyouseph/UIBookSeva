import React, { useState } from "react";
import { Search } from "lucide-react";

export default function SearchBar() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    console.log("Searching for:", searchQuery);
    // Add your search logic here
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  return (
    <div className="relative z-20 -mt-10 sm:-mt-14 px-4 sm:px-6 lg:px-8 mb-8 sm:mb-12">
      <div className="max-w-5xl mx-auto">
        <div className="relative">
          <div className="flex items-center bg-white rounded-full shadow-2xl overflow-hidden">
            <input
              type="text"
              placeholder="Search temples, services, poojas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 px-6 py-4 sm:py-5 text-sm sm:text-base text-gray-700 focus:outline-none"
            />
            <button
              onClick={handleSearch}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 sm:px-8 py-4 sm:py-5 transition-colors duration-300 flex items-center justify-center"
            >
              <Search className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
