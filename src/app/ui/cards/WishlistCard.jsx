import { Heart, Star } from "lucide-react";
import React from "react";
import Card from "./Card";
import Image from "next/image";
const WishlistCard = ({ item }) => {
  return (
    <Card className="p-6">
      <div className="flex items-center space-x-6">
        <div className="relative">
          <div className="w-24 h-24 bg-rose-100 rounded-xl flex items-center justify-center">
            <Image
              src={item.image}
              alt={item.name}
              width={100}
              height={100}
              className="rounded-xl h-full"
            />
          </div>
        </div>
        <div className="flex-1">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-lg font-bold text-gray-900">{item.name}</h3>
              <p className="text-sm text-gray-600">
                {item.brand} • {item.size}
              </p>
            </div>
            <div className="text-right">
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold text-gray-900">
                  ${item.price}
                </span>
                {item.originalPrice > item.price && (
                  <span className="text-sm text-gray-500 line-through">
                    ${item.originalPrice}
                  </span>
                )}
              </div>
              <div
                className={`text-sm ${
                  item.inStock ? "text-green-600" : "text-red-600"
                }`}
              >
                {item.inStock ? "In Stock" : "Out of Stock"}
              </div>
            </div>
          </div>
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex items-center space-x-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm text-gray-600">{item.rating}</span>
              <span className="text-sm text-gray-500">({item.reviews})</span>
            </div>
            <span className="text-sm text-gray-500">
              Added {item.dateAdded}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};
export default WishlistCard;
