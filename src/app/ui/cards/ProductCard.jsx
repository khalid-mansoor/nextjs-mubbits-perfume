"use client";
import { Heart, ShoppingBag, Star } from "lucide-react";
import { useState } from "react";

export default function ProductCard({ product }) {
  const [isLoved, setIsLoved] = useState(product.isLoved);

  return (
    <div className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 overflow-hidden transform hover:scale-105">
      {/* Product Image */}
      <div className="relative overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex space-x-2">
          {product.isNew && (
            <span className="bg-rose-500 text-white text-xs font-semibold px-2 py-1 rounded-full">
              New
            </span>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute top-4 right-4 flex flex-col space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <button
            onClick={() => setIsLoved(!isLoved)}
            className={`p-2 rounded-full backdrop-blur-sm transition-colors duration-200 ${
              isLoved
                ? "bg-rose-500 text-white"
                : "bg-white/80 text-gray-700 hover:bg-rose-500 hover:text-white"
            }`}
          >
            <Heart className={`w-4 h-4 ${isLoved ? "fill-current" : ""}`} />
          </button>
          <button className="p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-700 hover:bg-rose-500 hover:text-white transition-colors duration-200">
            <ShoppingBag className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Add Button */}
        <button className="absolute bottom-4 left-1/2 transform -translate-x-1/2 translate-y-full group-hover:translate-y-0 bg-white text-gray-900 px-6 py-2 rounded-full font-semibold hover:bg-rose-500 hover:text-white transition-all duration-300">
          Quick Add
        </button>
      </div>

      {/* Product Info */}
      <div className="p-6">
        <div className="text-sm text-gray-500 mb-1">{product.brand}</div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center space-x-2 mb-3">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? "text-yellow-400 fill-current"
                    : "text-gray-300"
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-gray-600">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center space-x-2">
          <span className="text-xl font-bold text-gray-900">
            {product.price}
          </span>
          {product.originalPrice && (
            <span className="text-sm text-gray-500 line-through">
              {product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
