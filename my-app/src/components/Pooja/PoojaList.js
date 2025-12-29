import { useState } from "react";
import { MapPin, Search } from "lucide-react";
import { Link } from "react-router-dom";
export default function PoojaList() {
  const [searchQuery, setSearchQuery] = useState("");

  const poojas = [
    {
      id: 1,
      image:
        "https://images.pexels.com/photos/7685496/pexels-photo-7685496.jpeg?auto=compress&cs=tinysrgb&w=800",
      name: "Griha Pravesh",
      location: "Housewarming Ritual",
      description:
        "Performed while entering a new house to purify space and invoke blessings for prosperity and good fortune.",
    },
    {
      id: 2,
      image:
        "https://images.pexels.com/photos/12556091/pexels-photo-12556091.jpeg?auto=compress&cs=tinysrgb&w=800",
      name: "Satyanarayan Pooja",
      location: "Lord Vishnu Worship",
      description:
        "A traditional ceremony conducted to seek blessings of Lord Vishnu, usually on special occasions and after achieving milestones.",
    },
    {
      id: 3,
      image:
        "https://images.pexels.com/photos/34420001/pexels-photo-34420001.jpeg?auto=compress&cs=tinysrgb&w=800",
      name: "Lakshmi Pooja",
      location: "Festival of Diwali",
      description:
        "Performed widely during Diwali to invoke Goddess Lakshmi for wealth, prosperity, and happiness at home.",
    },
    {
      id: 4,
      image:
        "https://images.pexels.com/photos/15902853/pexels-photo-15902853.jpeg?auto=compress&cs=tinysrgb&w=800",
      name: "Ganapathi Pooja",
      location: "New Beginnings",
      description:
        "Ritual worship of Lord Ganesha at the start of important events to remove obstacles and ensure success.",
    },
    {
      id: 5,
      image:
        "https://images.pexels.com/photos/34097190/pexels-photo-34097190.jpeg?auto=compress&cs=tinysrgb&w=800",
      name: "Durga Pooja",
      location: "Navratri Festival",
      description:
        "A major annual Hindu festival that worships Goddess Durga and celebrates the victory of good over evil.",
    },
    {
      id: 6,
      image:
        "https://images.pexels.com/photos/34485083/pexels-photo-34485083.jpeg?auto=compress&cs=tinysrgb&w=800",
      name: "Rudra Abhishekam",
      location: "Lord Shiva Ritual",
      description:
        "A powerful Vedic ritual involving anointing the Shiva Lingam; performed to attain health, peace, and relief from negativity.",
    },
    {
      id: 7,
      image:
        "https://images.pexels.com/photos/30634684/pexels-photo-30634684.jpeg?auto=compress&cs=tinysrgb&w=800",
      name: "Saraswati Pooja",
      location: "For Education & Wisdom",
      description:
        "Worship of Goddess Saraswati, widely celebrated during Vasant Panchami, seeking her blessings for intellect and music.",
    },
    {
      id: 8,
      image:
        "https://images.pexels.com/photos/19767003/pexels-photo-19767003.jpeg?auto=compress&cs=tinysrgb&w=800",
      name: "Satyanarayana Vrat",
      location: "Auspicious Occasions",
      description:
        "Similar to Satyanarayan Pooja, observed with fasting and holy ritual, marking celebrations and new ventures.",
    },
    {
      id: 9,
      image:
        "https://images.pexels.com/photos/12727876/pexels-photo-12727876.jpeg?auto=compress&cs=tinysrgb&w=800",
      name: "Chandi Homam",
      location: "Shakti Upasana",
      description:
        "A powerful fire ritual dedicated to Goddess Chandi for relief from suffering, health, and spiritual upliftment.",
    },
  ];

  const handleSearch = () => {
    console.log("Searching for:", searchQuery);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // Filter poojas based on search query
  const filteredPoojas = poojas.filter(
    (pooja) =>
      pooja.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pooja.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      pooja.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="w-full pt-4 pb-8 sm:pt-6 sm:pb-10 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Search Bar */}
        <div className="mb-8 sm:mb-12">
          <div className="max-w-3xl mx-auto">
            <div className="relative">
              <div className="flex items-center bg-white rounded-full shadow-lg overflow-hidden border-2 border-gray-100">
                <input
                  type="text"
                  placeholder="Search poojas, rituals, festival..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1 px-6 py-3 sm:py-4 text-sm sm:text-base text-gray-700 focus:outline-none"
                />
                <button
                  onClick={handleSearch}
                  className="text-white px-6 sm:px-8 py-3 sm:py-4 transition-colors duration-300 flex items-center justify-center"
                  style={{ backgroundColor: "rgb(249, 115, 22)" }}
                >
                  <Search className="w-5 h-5 sm:w-6 sm:h-6" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-4 sm:mb-6">
          <h2
            className="text-2xl sm:text-3xl lg:text-5xl font-bold mb-2 sm:mb-4"
            style={{ color: "#1a1a1a" }}
          >
            Sacred Poojas of India
          </h2>
          <p
            className="text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#4b5563" }}
          >
            Discover traditional poojas and rituals performed across India and
            begin your spiritual journey with divine blessings.
          </p>
        </div>

        {/* Results Count */}
        {searchQuery && (
          <div className="mb-6 text-center">
            <p className="text-sm text-gray-600">
              Found {filteredPoojas.length} pooja
              {filteredPoojas.length !== 1 ? "s" : ""}
            </p>
          </div>
        )}

        {/* Poojas Grid - 4 columns desktop, 2 columns mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredPoojas.length > 0 ? (
            filteredPoojas.map((pooja) => (
              <div key={pooja.id} className="group">
                {/* Pooja Image */}
                <div className="relative overflow-hidden rounded-lg mb-4 h-48 sm:h-52">
                  <img
                    src={pooja.image}
                    alt={pooja.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                {/* Pooja Details */}
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 line-clamp-2">
                    {pooja.name}
                  </h3>
                  {/* Location/Subheading */}
                  <div className="flex items-center gap-1.5">
                    <MapPin
                      className="w-3.5 h-3.5 flex-shrink-0"
                      style={{ color: "rgb(249, 115, 22)" }}
                    />
                    <p className="text-xs sm:text-sm font-medium text-gray-600 line-clamp-1">
                      {pooja.location}
                    </p>
                  </div>
                  {/* Description */}
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed line-clamp-3">
                    {pooja.description}
                  </p>
                  {/* Select Button */}
                  <Link to="/PoojaDetails">
                    <button
                      className="w-full mt-3 px-4 py-2 text-sm text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg transform hover:-translate-y-0.5"
                      style={{ backgroundColor: "rgb(249, 115, 22)" }}
                    >
                      Select Pooja
                    </button>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 lg:col-span-4 text-center py-12">
              <p className="text-gray-500 text-lg">
                No poojas found matching "{searchQuery}"
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
