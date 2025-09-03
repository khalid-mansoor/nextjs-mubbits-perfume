"use client";
import NotificationsCard from "@/app/ui/cards/NotificationsCard";
import { notifications } from "@/data";
import { Bell } from "lucide-react";
const MyAccountNotifications = () => {
  const getIconColor = (color) => {
    const colors = {
      blue: "text-blue-600 bg-blue-100",
      red: "text-red-600 bg-red-100",
      yellow: "text-yellow-600 bg-yellow-100",
      green: "text-green-600 bg-green-100",
      purple: "text-purple-600 bg-purple-100",
      gray: "text-gray-600 bg-gray-100",
      pink: "text-pink-600 bg-pink-100",
    };
    return colors[color] || colors.gray;
  };
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold flex items-center gap-2">
        <Bell className="w-5 h-5 text-blue-500" /> Notifications
      </h2>
      <div className="space-y-4">
        {notifications.map((notification) => {
          const IconComponent = notification.icon;
          return (
            <NotificationsCard
              key={notification.id}
              notification={notification}
              getIconColor={getIconColor}
              IconComponent={IconComponent}
            />
          );
        })}
      </div>
    </div>
  );
};
export default MyAccountNotifications;
