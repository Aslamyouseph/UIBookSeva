import { useState } from "react";
import {
  Clock,
  Calendar,
  Mail,
  Phone,
  MapPin,
  Send,
  Image as ImageIcon,
  Video,
  Sunrise,
  Sunset,
} from "lucide-react";

export default function TempleDetailsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    message: "",
  });

  const [galleryTab, setGalleryTab] = useState("images");

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (
      formData.name &&
      formData.email &&
      formData.mobile &&
      formData.message
    ) {
      console.log("Form submitted:", formData);
      alert("Thank you for your enquiry! We will get back to you soon.");
      setFormData({ name: "", email: "", mobile: "", message: "" });
    } else {
      alert("Please fill in all fields");
    }
  };

  const galleryImages = [
    "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80",
    "https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=800&q=80",
    "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800&q=80",
    "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
    "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80",
    "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80",
  ];

  const galleryVideos = [
    "https://www.youtube.com/embed/dQw4w9WgXcQ",
    "https://www.youtube.com/embed/9bZkp7q19f0",
    "https://www.youtube.com/embed/jNQXAC9IVRw",
    "https://www.youtube.com/embed/L_jWHffIx5E",
  ];

  const events = [
    {
      id: 1,
      title: "Maha Shivaratri",
      date: "March 8, 2025",
      description: "Grand celebration with special poojas and abhishekam",
      image:
        "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800&q=80",
    },
    {
      id: 2,
      title: "Annual Festival",
      date: "April 15-20, 2025",
      description: "Week-long festivities with cultural programs",
      image:
        "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80",
    },
    {
      id: 3,
      title: "Monthly Pooja",
      date: "Every Full Moon",
      description: "Special evening pooja and prasadam distribution",
      image:
        "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
    },
  ];

  return (
    <div className="w-full bg-gray-50">
      {/* 1. Banner Section */}
      <section className="relative h-[60vh] w-full">
        <img
          src="https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1600&q=80"
          alt="Temple Banner"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-2 sm:mb-4">
              Kakkoor Sree Ambasserikavu
            </h1>
            <p className="text-base sm:text-lg lg:text-xl">
              Ambasserykavu, Muvattupuzha
            </p>
          </div>
        </div>
      </section>

      {/* 2. Booking Section */}
      <section className="pt-3 pb-6 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
        <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-center mb-4 sm:mb-8 text-gray-900">
          Upadevathas
        </h2>
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-4 lg:gap-8">
            <div className="lg:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80"
                alt="Pooja Ceremony"
                className="w-full h-64 lg:h-full rounded-lg object-cover"
              />
            </div>
            <div className="lg:w-1/2">
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-3 sm:gap-4">
                {[
                  {
                    name: "Ganapathy Homam",
                    price: "₹501",
                    duration: "1 Hour",
                    image:
                      "https://images.unsplash.com/photo-1609920658906-8223bd289001?w=800&q=80",
                  },
                  {
                    name: "Devi Pooja",
                    price: "₹301",
                    duration: "45 Minutes",
                    image:
                      "https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80",
                  },
                  {
                    name: "Abhishekam",
                    price: "₹751",
                    duration: "1.5 Hours",
                    image:
                      "https://images.unsplash.com/photo-1587474260584-136574528ed5?w=800&q=80",
                  },
                  {
                    name: "Navagraha Pooja",
                    price: "₹601",
                    duration: "1 Hour",
                    image:
                      "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800&q=80",
                  },
                ].map((pooja, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
                  >
                    <div className="relative h-28 sm:h-36 overflow-hidden">
                      <img
                        src={pooja.image}
                        alt={pooja.name}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                      />
                    </div>
                    <div className="p-3 sm:p-4">
                      <h3 className="text-sm sm:text-base lg:text-lg font-bold mb-1 sm:mb-2 text-gray-900">
                        {pooja.name}
                      </h3>
                      <div className="mb-2 sm:mb-3">
                        <p
                          className="text-base sm:text-lg lg:text-xl font-bold mb-1"
                          style={{ color: "rgb(249, 115, 22)" }}
                        >
                          {pooja.price}
                        </p>
                        <p className="text-xs sm:text-sm text-gray-600">
                          {pooja.duration}
                        </p>
                      </div>
                      <button
                        className="w-full py-1.5 sm:py-2 text-xs sm:text-sm text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg"
                        style={{ backgroundColor: "rgb(249, 115, 22)" }}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. About Section */}
      <section className="py-6 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-center mb-4 sm:mb-8 text-gray-900">
            About the Temple
          </h2>
          <div className="grid md:grid-cols-2 gap-4 sm:gap-8 lg:gap-10 items-center">
            <div className="order-2 md:order-1">
              <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed mb-3">
                Kakkoor Sree Ambasserikavu is a renowned temple dedicated to
                Goddess Bhadrakali, situated in the serene landscapes of
                Muvattupuzha. The temple is known for its divine presence and
                peaceful atmosphere that attracts devotees from far and wide.
              </p>
              <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed mb-3">
                With centuries of spiritual heritage, this sacred place offers a
                sanctuary for prayer, meditation, and traditional rituals. The
                temple conducts various poojas and festivals throughout the
                year, maintaining the rich cultural traditions of Kerala.
              </p>
              <p className="text-sm sm:text-base lg:text-lg text-gray-700 leading-relaxed">
                Devotees visit this holy shrine seeking blessings for
                prosperity, health, and spiritual enlightenment. The temple's
                architecture reflects traditional Kerala style with intricate
                woodwork and sacred sanctums.
              </p>
            </div>
            <div className="order-1 md:order-2">
              <img
                src="https://images.unsplash.com/photo-1588416936097-41850ab3d86d?w=800&q=80"
                alt="Temple"
                className="w-full h-48 sm:h-64 lg:h-80 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>
      {/* 4. Gallery Section */}
      <section className="pt-2 pb-6 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-center mb-4 sm:mb-6 text-gray-900">
            Temple Gallery
          </h2>

          {/* Gallery Tabs */}
          <div className="flex justify-center gap-3 mb-4 sm:mb-6">
            <button
              onClick={() => setGalleryTab("images")}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                galleryTab === "images"
                  ? "text-white shadow-lg"
                  : "bg-white text-gray-700 shadow"
              }`}
              style={{
                backgroundColor:
                  galleryTab === "images" ? "rgb(249, 115, 22)" : "white",
              }}
            >
              <ImageIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              Images
            </button>
            <button
              onClick={() => setGalleryTab("videos")}
              className={`flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold transition-all text-sm sm:text-base ${
                galleryTab === "videos"
                  ? "text-white shadow-lg"
                  : "bg-white text-gray-700 shadow"
              }`}
              style={{
                backgroundColor:
                  galleryTab === "videos" ? "rgb(249, 115, 22)" : "white",
              }}
            >
              <Video className="w-4 h-4 sm:w-5 sm:h-5" />
              Videos
            </button>
          </div>

          {/* Gallery Content */}
          {galleryTab === "images" && (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-4">
              {galleryImages.map((image, index) => (
                <div
                  key={index}
                  className="relative overflow-hidden rounded-lg aspect-square group cursor-pointer"
                >
                  <img
                    src={image}
                    alt={`Gallery ${index + 1}`}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
              ))}
            </div>
          )}

          {galleryTab === "videos" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
              {galleryVideos.map((video, index) => (
                <div
                  key={index}
                  className="relative overflow-hidden rounded-lg aspect-video"
                >
                  <iframe
                    src={video}
                    title={`Video ${index + 1}`}
                    className="w-full h-full"
                    allowFullScreen
                  ></iframe>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Timings Section */}
      <section className="pt-2 pb-6 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-center mb-4 sm:mb-8 text-gray-900">
            Temple Timings
          </h2>
          <div className="bg-white rounded-lg shadow-lg p-4 sm:p-8">
            <div className="grid grid-cols-2 sm:grid-cols-2 gap-4 sm:gap-6">
              <div className="text-center p-3 sm:p-6 bg-orange-50 rounded-lg">
                <Sunrise
                  className="w-8 h-8 sm:w-12 sm:h-12 mx-auto mb-2 sm:mb-4"
                  style={{ color: "rgb(249, 115, 22)" }}
                />
                <h3 className="text-sm sm:text-lg lg:text-xl font-bold mb-1 sm:mb-2 text-gray-900">
                  Morning
                </h3>
                <p
                  className="text-base sm:text-xl lg:text-2xl font-bold"
                  style={{ color: "rgb(249, 115, 22)" }}
                >
                  5:00 AM - 12:00 PM
                </p>
              </div>
              <div className="text-center p-3 sm:p-6 bg-orange-50 rounded-lg">
                <Sunset
                  className="w-8 h-8 sm:w-12 sm:h-12 mx-auto mb-2 sm:mb-4"
                  style={{ color: "rgb(249, 115, 22)" }}
                />
                <h3 className="text-sm sm:text-lg lg:text-xl font-bold mb-1 sm:mb-2 text-gray-900">
                  Evening
                </h3>
                <p
                  className="text-base sm:text-xl lg:text-2xl font-bold"
                  style={{ color: "rgb(249, 115, 22)" }}
                >
                  5:00 PM - 8:00 PM
                </p>
              </div>
            </div>
            <div className="mt-4 sm:mt-6 text-center">
              <p className="text-xs sm:text-sm lg:text-base text-gray-600">
                Special poojas are conducted on festival days
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Latest Events */}
      <section className="pt-2 pb-6 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-center mb-4 sm:mb-8 text-gray-900">
            Upcoming Events
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
            {events.map((event) => (
              <div
                key={event.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative h-32 sm:h-40 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                <div className="p-3 sm:p-4 lg:p-5 bg-gradient-to-br from-orange-50 to-white">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Calendar
                      className="w-3.5 h-3.5 sm:w-4 sm:h-4"
                      style={{ color: "rgb(249, 115, 22)" }}
                    />
                    <span
                      className="text-xs sm:text-sm font-semibold"
                      style={{ color: "rgb(249, 115, 22)" }}
                    >
                      {event.date}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base lg:text-lg font-bold mb-1 sm:mb-2 text-gray-900">
                    {event.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Contact Form & Info */}
      <section className="py-6 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-center mb-4 sm:mb-8 text-gray-900">
            Contact Us
          </h2>
          <div className="grid lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-10">
            {/* Contact Information */}
            <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:p-8">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-5 text-gray-900">
                Get in Touch
              </h3>
              <div className="space-y-3 sm:space-y-5">
                <div className="flex items-start gap-2 sm:gap-3">
                  <MapPin
                    className="w-4 h-4 sm:w-5 sm:h-5 mt-1 flex-shrink-0"
                    style={{ color: "rgb(249, 115, 22)" }}
                  />
                  <div>
                    <h4 className="font-semibold text-xs sm:text-sm lg:text-base mb-0.5">
                      Address
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Ambasserykavu, Muvattupuzha
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2 sm:gap-3">
                  <Phone
                    className="w-4 h-4 sm:w-5 sm:h-5 mt-1 flex-shrink-0"
                    style={{ color: "rgb(249, 115, 22)" }}
                  />
                  <div>
                    <h4 className="font-semibold text-xs sm:text-sm lg:text-base mb-0.5">
                      Phone
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600">
                      Temple: 9447105324
                    </p>
                    <p className="text-xs sm:text-sm text-gray-600">
                      BookSeva Support: 9447018699
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2 sm:gap-3">
                  <Mail
                    className="w-4 h-4 sm:w-5 sm:h-5 mt-1 flex-shrink-0"
                    style={{ color: "rgb(249, 115, 22)" }}
                  />
                  <div>
                    <h4 className="font-semibold text-xs sm:text-sm lg:text-base mb-0.5">
                      Email
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 break-all">
                      anilnamboothiripad@gmail.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="bg-white rounded-lg shadow-lg p-4 sm:p-6 lg:p-8">
              <h3 className="text-lg sm:text-xl lg:text-2xl font-bold mb-3 sm:mb-5 text-gray-900">
                Send Enquiry
              </h3>
              <div className="space-y-3">
                <div>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your Name *"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-xs sm:text-sm lg:text-base"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="email"
                    placeholder="Your Email *"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-xs sm:text-sm lg:text-base"
                  />
                </div>
                <div>
                  <input
                    type="tel"
                    name="mobile"
                    placeholder="Mobile Number *"
                    value={formData.mobile}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-xs sm:text-sm lg:text-base"
                  />
                </div>
                <div>
                  <textarea
                    name="message"
                    placeholder="Your Message *"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows="4"
                    className="w-full px-3 py-2 sm:px-4 sm:py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-xs sm:text-sm lg:text-base resize-none"
                  ></textarea>
                </div>
                <button
                  onClick={handleSubmit}
                  className="w-full py-2 sm:py-3 text-white font-semibold rounded-lg transition-all duration-200 hover:shadow-lg flex items-center justify-center gap-2 text-xs sm:text-sm lg:text-base"
                  style={{ backgroundColor: "rgb(249, 115, 22)" }}
                >
                  <Send className="w-4 h-4 sm:w-5 sm:h-5" />
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Map Section */}
      <section className="pt-2 pb-6 mb-6 sm:mb-0 sm:py-10 lg:py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl sm:text-3xl lg:text-4xl font-bold text-center mb-4 sm:mb-8 text-gray-900">
            Find Us Here
          </h2>
          <div className="rounded-lg overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3929.5384825871877!2d76.5707!3d9.9817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwNTgnNTQuMSJOIDc2wrAzNCcxNC41IkU!5e0!3m2!1sen!2sin!4v1234567890"
              width="100%"
              height="350"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Temple Location"
            ></iframe>
          </div>
        </div>
      </section>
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
