import { useState } from "react";
import { IndianRupee, MapPin, Search } from "lucide-react";
import { Link } from "react-router-dom";
export default function PoojaDetailsPage() {
  const [activeTab, setActiveTab] = useState("deity");
  const [searchQuery, setSearchQuery] = useState("");

  const poojaData = {
    name: "Ganapathy Homam",
    deityInfo: {
      image:
        "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800&q=80",
      name: "Lord Ganesha",
      description:
        "Lord Ganesha, the elephant-headed deity, is worshipped as the remover of obstacles and the lord of beginnings.",
    },
    poojaInfo: [
      {
        id: 1,
        templeName: "Kakkoor Sree Ambasserikavu",
        location: "Muvattupuzha, Kerala",
        price: "₹501",
        description: "Traditional Ganapathy Homam ",
        deity: "Lord Ganesha",
        image:
          "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800&q=80",
      },
      {
        id: 2,
        templeName: "Sri Mahalakshmi Temple",
        location: "Ernakulam, Kerala",
        price: "₹751",
        description: "Special Ganapathy Homam conducted ",
        deity: "Lord Ganesha",
        image:
          "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80",
      },
      {
        id: 3,
        templeName: "Thrikkakara Temple",
        location: "Kochi, Kerala",
        price: "₹601",
        description: "Sacred Ganapathy Homam with traditional .",
        deity: "Lord Ganesha",
        image:
          "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
      },
    ],
  };

  const handleSearch = () => {
    console.log("Searching for:", searchQuery);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // Filter data based on search
  const filteredDeities = searchQuery
    ? [poojaData.deityInfo].filter((deity) =>
        deity.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [poojaData.deityInfo, poojaData.deityInfo, poojaData.deityInfo];

  const filteredPoojas = searchQuery
    ? poojaData.poojaInfo.filter(
        (pooja) =>
          pooja.templeName.toLowerCase().includes(searchQuery.toLowerCase()) ||
          pooja.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          pooja.deity.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : poojaData.poojaInfo;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4 sm:py-5">
          <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center text-gray-900">
            {poojaData.name}
          </h1>
        </div>
      </div>

      {/* Tab Buttons */}
      <div className="bg-white border-b sticky top-0 z-10 shadow-sm">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex gap-2 sm:gap-4 justify-center py-3">
            <button
              onClick={() => setActiveTab("deity")}
              className={`px-6 sm:px-8 py-2 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                activeTab === "deity"
                  ? "text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              style={{
                backgroundColor:
                  activeTab === "deity" ? "rgb(249, 115, 22)" : "",
              }}
            >
              Deity
            </button>
            <button
              onClick={() => setActiveTab("pooja")}
              className={`px-6 sm:px-8 py-2 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                activeTab === "pooja"
                  ? "text-white shadow-lg"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
              style={{
                backgroundColor:
                  activeTab === "pooja" ? "rgb(249, 115, 22)" : "",
              }}
            >
              Pooja
            </button>
          </div>
        </div>
        <div className="bg-white py-3 sm:py-4 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center bg-gray-50 rounded-full overflow-hidden border border-gray-200">
              <input
                type="text"
                placeholder="Search poojas, rituals, festivals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base text-gray-700 focus:outline-none bg-transparent"
              />
              <button
                onClick={handleSearch}
                className="text-white px-4 sm:px-6 py-2 sm:py-3 transition-colors duration-300 flex items-center justify-center"
                style={{ backgroundColor: "rgb(249, 115, 22)" }}
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}

      {/* Content Area */}
      <div className="max-w-6xl mx-auto px-4 py-4 sm:py-6">
        {/* Deity Tab Content */}
        {activeTab === "deity" && (
          <div className="animate-fadeIn">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
              {filteredDeities.map((deity, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                >
                  {/* Deity Image */}
                  <div className="relative h-32 sm:h-40 overflow-hidden">
                    <img
                      src={deity.image}
                      alt={deity.name}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                  </div>

                  {/* Deity Details */}
                  <div className="p-3">
                    <h2 className="text-sm sm:text-base lg:text-lg font-bold mb-1.5 text-gray-900">
                      {deity.name}
                    </h2>
                    <p className="text-xs sm:text-sm text-gray-700 leading-relaxed mb-2 line-clamp-2">
                      {deity.description}
                    </p>
                    <button
                      className="w-full px-3 py-1.5 text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg text-xs sm:text-sm"
                      style={{ backgroundColor: "rgb(249, 115, 22)" }}
                    >
                      Select
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Pooja Tab Content */}
        {activeTab === "pooja" && (
          <div className="animate-fadeIn">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
              {filteredPoojas.map((pooja) => (
                <div
                  key={pooja.id}
                  className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow flex h-[200px]"
                >
                  {/* Pooja Image - Horizontal Layout */}
                  <div className="relative w-36 sm:w-44 flex-shrink-0 overflow-hidden">
                    <img
                      src={pooja.image}
                      alt={pooja.templeName}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    />
                  </div>

                  <div className="p-2.5 sm:p-3 flex flex-col justify-between flex-1 min-h-0">
                    <div className="flex-1 overflow-hidden">
                      {/* Temple Name and Location */}
                      <div className="mb-1">
                        <h3 className="text-sm sm:text-base font-bold text-gray-900 mb-0.5 line-clamp-1 leading-tight">
                          {pooja.templeName}
                        </h3>
                        <div className="flex items-center gap-1 text-gray-600">
                          <MapPin
                            className="w-3 h-3 flex-shrink-0"
                            style={{ color: "rgb(249, 115, 22)" }}
                          />
                          <span className="text-xs line-clamp-1">
                            {pooja.location}
                          </span>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="mb-1">
                        <div className="flex items-center gap-1">
                          <IndianRupee
                            className="w-3.5 h-3.5"
                            style={{ color: "rgb(249, 115, 22)" }}
                          />
                          <span
                            className="text-base sm:text-lg font-bold leading-tight"
                            style={{ color: "rgb(249, 115, 22)" }}
                          >
                            {pooja.price.replace("₹", "")}
                          </span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-xs text-gray-700 leading-snug mb-1 line-clamp-2">
                        {pooja.description}
                      </p>

                      {/* Deity Highlight */}
                      <div className="mb-1.5 p-1.5 bg-orange-50 rounded border-l-2 border-orange-500">
                        <p className="text-xs text-gray-600">
                          Deity:{" "}
                          <span className="font-bold text-gray-900">
                            {pooja.deity}
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Book Button */}
                    <Link
                      to="/Payment"
                      className="w-full px-3 py-1.5 text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg text-xs sm:text-sm flex items-center justify-center"
                      style={{ backgroundColor: "rgb(249, 115, 22)" }}
                    >
                      Book Now
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      {/*Floating Share Icone */}
      <div className="fixed top-4 right-4 z-50">
        <button
          onClick={() => {
            if (navigator.share) {
              navigator.share({
                title: "Kakkoor Sree Ambasserikavu",
                text: "Check out this temple website",
                url: window.location.href,
              });
            } else {
              alert("Sharing not supported on this device");
            }
          }}
          className="bg-orange-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-lg hover:bg-orange-700 transition-all duration-200 hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 animate-pulse"
        >
          {/* Enhanced Share Icon - Bootstrap-style for a sleek, minimalist look */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="currentColor"
            className="bi bi-share"
            viewBox="0 0 16 16"
          >
            <path d="M13.5 1a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3M11 2.5a2.5 2.5 0 1 1 .603 1.628l-6.718 3.12a2.5 2.5 0 0 1 0 1.504l6.718 3.12a2.5 2.5 0 1 1-.488.876l-6.718-3.12a2.5 2.5 0 1 1 0-3.256l6.718-3.12A2.5 2.5 0 0 1 11 2.5m-8.5 4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3m11 5.5a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3" />
          </svg>
        </button>
      </div>
    </div>
  );
}
