import { useState } from "react";
import { ArrowLeft, Calendar, Info, Plus, Trash2 } from "lucide-react";

export default function Payment() {
  const [continuousBooking, setContinuousBooking] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [selectedDate, setSelectedDate] = useState("");
  const [devoteeName, setDevoteeName] = useState("");
  const [devoteeStar, setDevoteeStar] = useState("");
  const [devotees, setDevotees] = useState([]);
  const [remarks, setRemarks] = useState("");
  const [showRemarks, setShowRemarks] = useState(false);

  const poojaDetails = {
    name: "VILAKKU",
    price: 10.0,
    quantity: 10,
  };

  const starOptions = [
    "ShubhaNakshathram - ഉത്രട്ടാതി",
    "Ashwini - അശ്വതി",
    "Bharani - ഭരണി",
    "Krittika - കാർത്തിക",
    "Rohini - രോഹിണി",
    "Mrigashira - മകയിരം",
    "Ardra - തിരുവാതിര",
    "Punarvasu - പുണർതം",
    "Pushya - പൂയം",
    "Ashlesha - ആയില്യം",
  ];

  const handleAddDevotee = () => {
    if (devoteeName.trim() && devoteeStar) {
      setDevotees([
        ...devotees,
        {
          name: devoteeName.trim(),
          star: devoteeStar,
          id: Date.now() + Math.random(),
        },
      ]);
      setDevoteeName("");
      setDevoteeStar("");
    }
  };

  const handleRemoveDevotee = (id) => {
    setDevotees(devotees.filter((devotee) => devotee.id !== id));
  };

  const handleSave = () => {
    if (!selectedDate) {
      alert("Please select a date");
      return;
    }

    if (devotees.length === 0) {
      alert("Please add at least one devotee");
      return;
    }

    // Here you would typically send data to backend
    const bookingData = {
      pooja: poojaDetails,
      continuousBooking,
      quantity,
      date: selectedDate,
      devotees,
      remarks: showRemarks ? remarks : "",
      totalPrice: totalPrice,
    };

    console.log("Booking Data:", bookingData);
    alert("Booking saved successfully!");
  };

  const handleCancel = () => {
    if (
      window.confirm("Are you sure you want to cancel? All data will be lost.")
    ) {
      setContinuousBooking(false);
      setQuantity(1);
      setSelectedDate("");
      setDevoteeName("");
      setDevoteeStar("");
      setDevotees([]);
      setRemarks("");
      setShowRemarks(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleAddDevotee();
    }
  };

  const totalPrice = poojaDetails.price * quantity;

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 to-orange-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-rose-700 to-red-600 text-white shadow-xl sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="hover:bg-rose-800 p-2 rounded-lg transition-colors duration-200">
              <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <div>
              <h1 className="text-lg sm:text-xl lg:text-2xl font-bold">
                {poojaDetails.name} Booking
              </h1>
              <p className="text-rose-100 text-sm mt-1">
                {quantity} × ${poojaDetails.price.toFixed(2)} = $
                {totalPrice.toFixed(2)}
              </p>
            </div>
          </div>
          <button className="hover:bg-rose-800 p-2 rounded-full transition-colors duration-200">
            <Info className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8">
        <div className="bg-white rounded-2xl shadow-xl p-4 sm:p-6 lg:p-8 mb-6 border border-rose-100">
          {/* Continuous Booking Toggle */}
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-rose-200">
            <div className="flex-1">
              <span className="text-base sm:text-lg font-semibold text-gray-800">
                Continuous date booking
              </span>
              <p className="text-sm text-gray-600 mt-1">
                Book for multiple consecutive dates
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setContinuousBooking(!continuousBooking)}
                className={`relative inline-flex h-8 w-16 items-center rounded-full transition-colors duration-300 ${
                  continuousBooking ? "bg-green-500" : "bg-gray-300"
                }`}
              >
                <span
                  className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-lg transition-transform duration-300 ${
                    continuousBooking ? "translate-x-9" : "translate-x-1"
                  }`}
                />
              </button>
              <span
                className={`text-sm font-bold w-8 ${
                  continuousBooking ? "text-green-600" : "text-red-600"
                }`}
              >
                {continuousBooking ? "ON" : "OFF"}
              </span>
            </div>
          </div>

          {/* Quantity and Date Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Quantity */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Quantity
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => {
                    const value = Math.max(1, parseInt(e.target.value) || 1);
                    setQuantity(value);
                  }}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200 text-base"
                  min="1"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">
                  items
                </div>
              </div>
            </div>

            {/* Date */}
            <div className="space-y-2">
              <label className="block text-sm font-semibold text-gray-700">
                Select Date
              </label>
              <div className="relative">
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split("T")[0]}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200 text-base"
                />
                <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-rose-600 text-white px-3 py-2 rounded-lg hover:bg-rose-700 transition-colors duration-200 text-xs font-semibold flex items-center gap-1 shadow-md">
                  <Calendar className="w-3.5 h-3.5" />
                  PANCHANGAM
                </button>
              </div>
            </div>
          </div>

          {/* Devotee Information */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              Devotee Information
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              {/* Devotee Name */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Devotee Name
                </label>
                <input
                  type="text"
                  placeholder="Enter devotee name"
                  value={devoteeName}
                  onChange={(e) => setDevoteeName(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200 text-base"
                />
              </div>

              {/* Devotee Star */}
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-gray-700">
                  Devotee Star
                </label>
                <div className="flex gap-2">
                  <select
                    value={devoteeStar}
                    onChange={(e) => setDevoteeStar(e.target.value)}
                    className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200 text-base"
                  >
                    <option value="">Select Star</option>
                    {starOptions.map((star, index) => (
                      <option key={index} value={star}>
                        {star}
                      </option>
                    ))}
                  </select>
                  <button
                    onClick={handleAddDevotee}
                    disabled={!devoteeName.trim() || !devoteeStar}
                    className="bg-rose-600 text-white px-4 py-3 rounded-xl hover:bg-rose-700 transition-colors duration-200 font-semibold text-sm whitespace-nowrap flex items-center gap-2 shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="w-4 h-4" />
                    ADD
                  </button>
                </div>
              </div>
            </div>

            {/* Devotees List */}
            {devotees.length > 0 && (
              <div className="mt-6">
                <h4 className="text-md font-semibold text-gray-700 mb-3">
                  Added Devotees ({devotees.length})
                </h4>
                <div className="space-y-3">
                  {devotees.map((devotee) => (
                    <div
                      key={devotee.id}
                      className="flex items-center justify-between bg-rose-50 p-4 rounded-xl border border-rose-200 hover:bg-rose-100 transition-colors duration-200"
                    >
                      <div className="flex-1">
                        <p className="font-semibold text-gray-900 text-base">
                          {devotee.name}
                        </p>
                        <p className="text-sm text-gray-600 mt-1">
                          {devotee.star}
                        </p>
                      </div>
                      <button
                        onClick={() => handleRemoveDevotee(devotee.id)}
                        className="text-rose-600 hover:bg-rose-200 p-2 rounded-lg transition-colors duration-200 ml-4"
                        title="Remove devotee"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Remarks Section */}
          {showRemarks && (
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Additional Remarks
              </label>
              <textarea
                value={remarks}
                onChange={(e) => setRemarks(e.target.value)}
                placeholder="Enter any additional remarks or special instructions..."
                rows="3"
                className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200 text-base resize-none"
              />
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-4 pt-4 border-t border-rose-200">
            <button
              onClick={handleSave}
              className="w-full bg-gradient-to-r from-amber-400 to-amber-500 text-gray-900 font-bold py-4 rounded-xl hover:from-amber-500 hover:to-amber-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-base"
            >
              SAVE BOOKING
            </button>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={handleCancel}
                className="bg-gradient-to-r from-gray-500 to-gray-600 text-white font-bold py-3 rounded-xl hover:from-gray-600 hover:to-gray-700 transition-all duration-300 shadow-lg hover:shadow-xl text-base"
              >
                CANCEL
              </button>
              <button
                onClick={() => setShowRemarks(!showRemarks)}
                className="bg-gradient-to-r from-rose-600 to-rose-700 text-white font-bold py-3 rounded-xl hover:from-rose-700 hover:to-rose-800 transition-all duration-300 shadow-lg hover:shadow-xl text-base"
              >
                {showRemarks ? "HIDE REMARKS" : "ADD REMARKS"}
              </button>
            </div>
          </div>
        </div>

        {/* Summary Card */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-rose-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            Booking Summary
          </h3>
          <div className="space-y-3">
            <div className="flex justify-between text-gray-600">
              <span>Pooja:</span>
              <span className="font-semibold">{poojaDetails.name}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Quantity:</span>
              <span className="font-semibold">{quantity}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Date:</span>
              <span className="font-semibold">
                {selectedDate || "Not selected"}
              </span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Devotees:</span>
              <span className="font-semibold">{devotees.length}</span>
            </div>
            <div className="border-t border-gray-200 pt-3">
              <div className="flex justify-between text-lg font-bold text-rose-700">
                <span>Total Amount:</span>
                <span>${totalPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
