"use client";
import { Award, Calendar, MapPin, Star, ArrowRight } from "lucide-react";
import { useState } from "react";

const BrandCard = ({ brand }) => {
  const [hovered, setHovered] = useState(false);
  const IconComponent = brand.icon;

  return (
    <div
      className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-700 overflow-hidden transform hover:scale-105"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Cover Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={brand.coverImage}
          alt={brand.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
        />
        <div
          className={`absolute inset-0 bg-gradient-to-br ${brand.gradient} opacity-80 group-hover:opacity-90 transition-opacity duration-500`}
        ></div>

        {/* Logo */}
        <div className="absolute top-6 left-6">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
            <IconComponent className="w-8 h-8 text-white" />
          </div>
        </div>

        {/* Exclusive Badge */}
        {brand.isExclusive && (
          <div className="absolute top-6 right-6">
            <span className="bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full">
              Exclusive
            </span>
          </div>
        )}

        {/* Brand Name Overlay */}
        <div className="absolute bottom-6 left-6 text-white">
          <h3 className="text-2xl font-bold mb-1">{brand.name}</h3>
          <p className="text-sm opacity-90">{brand.tagline}</p>
        </div>
      </div>

      {/* Info */}
      <div className="p-6">
        <p className="text-gray-600 text-sm mb-4 leading-relaxed">
          {brand.description}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center space-x-2">
            <MapPin className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">{brand.country}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600">Est. {brand.founded}</span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center space-x-4 mb-4">
          <div className="flex items-center space-x-1">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(brand.rating)
                    ? "text-yellow-400 fill-current"
                    : "text-gray-300"
                }`}
              />
            ))}
            <span className="text-sm font-semibold text-gray-900 ml-2">
              {brand.rating}
            </span>
          </div>
          <span className="text-sm text-gray-500">
            ({brand.reviews} reviews)
          </span>
        </div>

        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-gray-600">
            <span className="font-semibold text-gray-900">
              {brand.productsCount}
            </span>{" "}
            products
          </div>
          <div className="text-sm text-gray-600">{brand.priceRange}</div>
        </div>

        <div className="bg-gray-50 rounded-xl p-4 mb-6">
          <div className="flex items-center space-x-2 mb-2">
            <Award className="w-4 h-4 text-rose-600" />
            <span className="text-sm font-semibold text-gray-900">
              Bestseller
            </span>
          </div>
          <p className="text-sm text-gray-600">{brand.bestseller}</p>
        </div>

        <button className="w-full bg-gradient-to-r from-rose-600 to-pink-600 text-white py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2">
          <span>Explore {brand.name}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {hovered && (
        <div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 to-pink-500/20 pointer-events-none transition-opacity duration-300"></div>
      )}
    </div>
  );
};

export default BrandCard;
