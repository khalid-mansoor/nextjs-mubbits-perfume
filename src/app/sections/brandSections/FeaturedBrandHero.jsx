"use client";
import { ArrowRight, Calendar, MapPin, Star } from "lucide-react";

const FeaturedBrandHero = ({
  brand,
  featuredBrands,
  featuredBrandIndex,
  setFeaturedBrandIndex,
}) => {
  const IconComponent = brand.icon;

  return (
    <div
      className={`relative h-96 rounded-3xl overflow-hidden bg-gradient-to-br ${brand.gradient} transition-all duration-1000`}
    >
      <div className="absolute inset-0">
        <img
          src={brand.coverImage}
          alt={brand.name}
          className="w-full h-full object-cover opacity-30"
        />
      </div>

      <div className="relative h-full flex items-center justify-between text-white p-12">
        <div className="space-y-6 max-w-2xl">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
              <IconComponent className="w-6 h-6" />
            </div>
            <span className="text-sm font-medium bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full">
              Featured Brand
            </span>
          </div>

          <div>
            <h2 className="text-5xl font-bold mb-3">{brand.name}</h2>
            <p className="text-xl opacity-90 mb-4">{brand.tagline}</p>
            <p className="text-lg opacity-80 leading-relaxed">
              {brand.description}
            </p>
          </div>

          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <MapPin className="w-5 h-5" />
              <span>{brand.country}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>Since {brand.founded}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Star className="w-5 h-5 fill-current text-yellow-400" />
              <span>{brand.rating}/5</span>
            </div>
          </div>

          <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 flex items-center space-x-2">
            <span>Shop {brand.name}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Floating Icon */}
        <div className="hidden lg:block">
          <div className="relative">
            <div className="w-64 h-64 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center animate-pulse-slow">
              <div className="w-48 h-48 bg-white/10 rounded-full flex items-center justify-center">
                <IconComponent className="w-24 h-24 text-white/60" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {featuredBrands.map((_, index) => (
          <button
            key={index}
            onClick={() => setFeaturedBrandIndex(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === featuredBrandIndex
                ? "bg-white scale-125"
                : "bg-white/50 hover:bg-white/75"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default FeaturedBrandHero;
