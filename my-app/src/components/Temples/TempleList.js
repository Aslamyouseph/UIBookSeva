import { useState } from "react";
import { MapPin, Search } from "lucide-react";
import { Link } from "react-router-dom";
export default function TempleList() {
  const [searchQuery, setSearchQuery] = useState("");

  const temples = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80",
      name: "Meenakshi Amman Temple",
      location: "Madurai, Tamil Nadu",
      description:
        "Ancient Dravidian temple dedicated to Goddess Meenakshi and Lord Sundareswarar, renowned for its towering gopurams and intricate sculptures.",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=800&q=80",
      name: "Golden Amman Temple",
      location: "Amritsar, Punjab",
      description:
        "Sacred Sikh shrine featuring stunning gold-plated architecture, surrounded by the serene Amrit Sarovar holy pool.",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800&q=80",
      name: "Somnath  Temple",
      location: "Gujarat",
      description:
        "First among the twelve Jyotirlinga shrines of Lord Shiva, located on the shores of the Arabian Sea with magnificent coastal views.",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
      name: "Jagannath Temple",
      location: "Puri, Odisha",
      description:
        "Famous pilgrimage site known for the annual Rath Yatra festival, dedicated to Lord Jagannath, an incarnation of Lord Vishnu.",
    },
    {
      id: 5,
      image:
        "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80",
      name: "Brihadeeswara Temple",
      location: "Thanjavur, Tamil Nadu",
      description:
        "UNESCO World Heritage Site, exemplary Chola architecture with a towering vimana and magnificent Nandi statue carved from single granite.",
    },
    {
      id: 6,
      image:
        "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80",
      name: "Kedarnath Golden Temple",
      location: "Uttarakhand",
      description:
        "Sacred Himalayan shrine and one of the Char Dham pilgrimage sites, set amidst breathtaking mountain peaks at 3,583 meters altitude.",
    },
    {
      id: 7,
      image:
        "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
      name: "Tirupati Balaji Temple",
      location: "Tirupati, Andhra Pradesh",
      description:
        "One of the richest and most visited temples in the world, dedicated to Lord Venkateswara, attracting millions of devotees annually.",
    },
    {
      id: 8,
      image:
        "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80",
      name: "Kashi Vishwanath Temple",
      location: "Varanasi, Uttar Pradesh",
      description:
        "Ancient temple dedicated to Lord Shiva, located on the banks of the sacred Ganges River, one of the most sacred sites in Hinduism.",
    },
    {
      id: 9,
      image:
        "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800&q=80",
      name: "Shirdi Sai Baba Temple",
      location: "Shirdi, Maharashtra",
      description:
        "Spiritual sanctuary dedicated to the revered saint Sai Baba, known for his teachings of universal love and religious harmony.",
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

  // Filter temples based on search query
  const filteredTemples = temples.filter(
    (temple) =>
      temple.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      temple.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      temple.description.toLowerCase().includes(searchQuery.toLowerCase())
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
                  placeholder="Search temples, location, services..."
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
            Sacred Temples of India
          </h2>
          <p
            className="text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{ color: "#4b5563" }}
          >
            Explore divine destinations and plan your spiritual journey to
            India's most revered temples
          </p>
        </div>

        {/* Results Count */}
        {searchQuery && (
          <div className="mb-6 text-center">
            <p className="text-sm text-gray-600">
              Found {filteredTemples.length} temple
              {filteredTemples.length !== 1 ? "s" : ""}
            </p>
          </div>
        )}

        {/* Temples Grid - 4 columns desktop, 2 columns mobile */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {filteredTemples.length > 0 ? (
            filteredTemples.map((temple) => (
              <div key={temple.id} className="group">
                {/* Temple Image */}
                <div className="relative overflow-hidden rounded-lg mb-4 h-48 sm:h-52">
                  <img
                    src={temple.image}
                    alt={temple.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                {/* Temple Details */}
                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 line-clamp-2">
                    {temple.name}
                  </h3>
                  {/* Location */}
                  <div className="flex items-center gap-1.5">
                    <MapPin
                      className="w-3.5 h-3.5 flex-shrink-0"
                      style={{ color: "rgb(249, 115, 22)" }}
                    />
                    <p className="text-xs sm:text-sm font-medium text-gray-600 line-clamp-1">
                      {temple.location}
                    </p>
                  </div>
                  {/* Description */}
                  <p className="text-xs sm:text-sm text-gray-700 leading-relaxed line-clamp-3">
                    {temple.description}
                  </p>
                  {/* Select Button */}

                  <Link to="/TempleDetails">
                    <button
                      className="w-full mt-3 px-4 py-2 text-sm text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg transform hover:-translate-y-0.5"
                      style={{ backgroundColor: "rgb(249, 115, 22)" }}
                    >
                      Select Temple
                    </button>
                  </Link>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-2 lg:col-span-4 text-center py-12">
              <p className="text-gray-500 text-lg">
                No temples found matching "{searchQuery}"
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
