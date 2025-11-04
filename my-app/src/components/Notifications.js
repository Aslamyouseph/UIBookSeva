import React, { useState } from "react";
import {
  Bell,
  CheckCircle,
  Info,
  AlertCircle,
  Clock,
  Trash2,
  Check,
  X,
  Filter,
  BellOff,
  Calendar,
  MapPin,
  Gift,
} from "lucide-react";

export default function NotificationPage() {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: "success",
      title: "Booking Confirmed",
      message:
        "Your Pooja booking at Sri Krishna Temple has been confirmed for December 15, 2025.",
      time: "2 minutes ago",
      read: false,
      icon: CheckCircle,
      category: "booking",
    },
    {
      id: 2,
      type: "info",
      title: "Live Darshan Available",
      message:
        "Join the evening Aarti live stream at Guruvayur Temple starting in 30 minutes.",
      time: "1 hour ago",
      read: false,
      icon: Info,
      category: "temple",
    },
    {
      id: 3,
      type: "success",
      title: "Pooja Completed",
      message:
        "Your Abhishekam at Tirupati Temple has been successfully performed. Prasadam will be dispatched soon.",
      time: "3 hours ago",
      read: true,
      icon: CheckCircle,
      category: "service",
    },
    {
      id: 4,
      type: "warning",
      title: "Special Festival Alert",
      message:
        "Diwali special poojas are now available for booking. Book now to secure your slot!",
      time: "5 hours ago",
      read: false,
      icon: Gift,
      category: "festival",
    },
    {
      id: 5,
      type: "info",
      title: "Upcoming Booking Reminder",
      message:
        "Your scheduled Satyanarayana Pooja at Sai Baba Temple is tomorrow at 10:00 AM.",
      time: "1 day ago",
      read: true,
      icon: Calendar,
      category: "reminder",
    },
    {
      id: 6,
      type: "success",
      title: "Prasadam Dispatched",
      message:
        "Your prasadam from Kashi Vishwanath Temple has been dispatched. Track your delivery.",
      time: "2 days ago",
      read: true,
      icon: MapPin,
      category: "delivery",
    },
    {
      id: 7,
      type: "info",
      title: "New Temple Added",
      message:
        "Rameshwaram Temple is now available on BookSeva. Explore seva options now!",
      time: "3 days ago",
      read: true,
      icon: Info,
      category: "temple",
    },
    {
      id: 8,
      type: "warning",
      title: "Payment Reminder",
      message:
        "Complete your pending payment for Lakshmi Pooja booking at Golden Temple.",
      time: "4 days ago",
      read: false,
      icon: AlertCircle,
      category: "payment",
    },
  ]);

  const [filter, setFilter] = useState("all"); // all, unread, read
  const [selectedCategory, setSelectedCategory] = useState("all");

  const handleMarkAsRead = (id) => {
    setNotifications(
      notifications.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((notif) => ({ ...notif, read: true })));
  };

  const handleDelete = (id) => {
    setNotifications(notifications.filter((notif) => notif.id !== id));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const getFilteredNotifications = () => {
    let filtered = notifications;

    if (filter === "unread") {
      filtered = filtered.filter((n) => !n.read);
    } else if (filter === "read") {
      filtered = filtered.filter((n) => n.read);
    }

    if (selectedCategory !== "all") {
      filtered = filtered.filter((n) => n.category === selectedCategory);
    }

    return filtered;
  };

  const filteredNotifications = getFilteredNotifications();
  const unreadCount = notifications.filter((n) => !n.read).length;

  const getTypeStyles = (type) => {
    switch (type) {
      case "success":
        return {
          bg: "bg-green-50",
          border: "border-green-200",
          icon: "text-green-600",
          dot: "bg-green-500",
        };
      case "warning":
        return {
          bg: "bg-amber-50",
          border: "border-amber-200",
          icon: "text-amber-600",
          dot: "bg-amber-500",
        };
      case "info":
        return {
          bg: "bg-blue-50",
          border: "border-blue-200",
          icon: "text-blue-600",
          dot: "bg-blue-500",
        };
      default:
        return {
          bg: "bg-gray-50",
          border: "border-gray-200",
          icon: "text-gray-600",
          dot: "bg-gray-500",
        };
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 via-white to-amber-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 via-amber-500 to-yellow-500 text-white">
        <div className="max-w-6xl mx-auto px-4 py-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                <Bell className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-4xl font-bold mb-2">Notifications</h1>
                <p className="text-white text-opacity-90">
                  Stay updated with your bookings and temple activities
                </p>
              </div>
            </div>
            {unreadCount > 0 && (
              <div className="hidden md:flex items-center gap-2 bg-white bg-opacity-20 backdrop-blur-sm rounded-full px-6 py-3">
                <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                <span className="font-semibold">{unreadCount} New</span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Controls Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Filter Tabs */}
            <div className="flex gap-2">
              <button
                onClick={() => setFilter("all")}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === "all"
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                All ({notifications.length})
              </button>
              <button
                onClick={() => setFilter("unread")}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === "unread"
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Unread ({unreadCount})
              </button>
              <button
                onClick={() => setFilter("read")}
                className={`px-4 py-2 rounded-lg font-medium transition ${
                  filter === "read"
                    ? "bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Read ({notifications.filter((n) => n.read).length})
              </button>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2">
              {unreadCount > 0 && (
                <button
                  onClick={handleMarkAllAsRead}
                  className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition font-medium"
                >
                  <Check className="w-4 h-4" />
                  Mark All Read
                </button>
              )}
              {notifications.length > 0 && (
                <button
                  onClick={handleClearAll}
                  className="flex items-center gap-2 px-4 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition font-medium"
                >
                  <Trash2 className="w-4 h-4" />
                  Clear All
                </button>
              )}
            </div>
          </div>

          {/* Category Filter */}
        </div>

        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-gray-100 rounded-full mb-4">
                <BellOff className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                No Notifications
              </h3>
              <p className="text-gray-600">
                {filter === "unread"
                  ? "You're all caught up! No unread notifications."
                  : "You don't have any notifications yet."}
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification) => {
              const Icon = notification.icon;
              const styles = getTypeStyles(notification.type);

              return (
                <div
                  key={notification.id}
                  className={`bg-white rounded-xl shadow-md hover:shadow-lg transition-all overflow-hidden border ${
                    !notification.read
                      ? "border-orange-200 border-l-4"
                      : "border-gray-200"
                  }`}
                >
                  <div className="p-6">
                    <div className="flex items-start gap-4">
                      {/* Icon */}
                      <div
                        className={`w-12 h-12 ${styles.bg} rounded-xl flex items-center justify-center flex-shrink-0`}
                      >
                        <Icon className={`w-6 h-6 ${styles.icon}`} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-4 mb-2">
                          <div className="flex items-center gap-2">
                            <h3 className="text-lg font-semibold text-gray-900">
                              {notification.title}
                            </h3>
                            {!notification.read && (
                              <div
                                className={`w-2 h-2 ${styles.dot} rounded-full`}
                              ></div>
                            )}
                          </div>
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {!notification.read && (
                              <button
                                onClick={() =>
                                  handleMarkAsRead(notification.id)
                                }
                                className="p-2 hover:bg-blue-50 rounded-lg transition text-blue-600"
                                title="Mark as read"
                              >
                                <Check className="w-4 h-4" />
                              </button>
                            )}
                            <button
                              onClick={() => handleDelete(notification.id)}
                              className="p-2 hover:bg-red-50 rounded-lg transition text-red-600"
                              title="Delete"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <p className="text-gray-700 mb-3 leading-relaxed">
                          {notification.message}
                        </p>

                        <div className="flex items-center gap-4 text-sm">
                          <div className="flex items-center gap-1 text-gray-500">
                            <Clock className="w-4 h-4" />
                            <span>{notification.time}</span>
                          </div>
                          
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
