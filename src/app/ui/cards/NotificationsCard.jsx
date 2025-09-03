import React from "react";
import Card from "./Card";
const NotificationsCard = ({ notification, getIconColor, IconComponent }) => {
  return (
    <Card
      key={notification.id}
      className={`p-6 transition-all duration-200 ${
        !notification.read ? "bg-rose-50 border-rose-200" : "hover:shadow-md"
      }`}
    >
      <div className="flex items-start space-x-4">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center ${getIconColor(
            notification.color
          )}`}
        >
          <IconComponent className="w-6 h-6" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-2">
            <div className="flex items-center space-x-3">
              <h3 className="text-lg font-semibold text-gray-900">
                {notification.title}
              </h3>
              {!notification.read && (
                <div className="w-2 h-2 bg-rose-600 rounded-full"></div>
              )}
            </div>
            <span className="text-sm text-gray-500 whitespace-nowrap">
              {notification.time}
            </span>
          </div>
          <p className="text-gray-600 mb-4">{notification.message}</p>
        </div>
      </div>
    </Card>
  );
};
export default NotificationsCard;
