"use client";
import { collections } from "@/data";
import { ArrowRight, Sparkles } from "lucide-react";
import React, { useState } from "react";

const Collections = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  return (
    <>
      <section className="py-12 bg-gradient-to-br from-gray-50 to-white max-w-7xl mx-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center space-x-2 bg-rose-100 text-rose-600 px-4 py-2 rounded-full text-sm font-medium mb-4">
              <Sparkles className="w-4 h-4" />
              <span>Curated Collections</span>
            </div>
            <h2 className="text-4xl lg:text-4xl font-bold text-gray-900 mb-4">
              Signature
              <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent">
                {" "}
                Collections
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-xl mx-auto">
              Discover our handpicked collections, each telling a unique story
              through exquisite fragrances
            </p>
          </div>
        </div>

        {/* Background decorative elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-20 left-10 w-32 h-32 bg-rose-200/20 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-pink-200/20 rounded-full blur-xl"></div>
          <div className="absolute top-1/2 left-1/4 w-24 h-24 bg-purple-200/20 rounded-full blur-xl"></div>
        </div>
        {/* Collections Grid */}
        <div className="grid lg:grid-cols-3 gap-8 ">
          {collections.map((collection) => {
            const IconComponent = collection.icon;
            return (
              <div
                key={collection.id}
                className="group relative overflow-hidden rounded-3xl cursor-pointer transform hover:scale-105 transition-all duration-700"
                onMouseEnter={() => setHoveredCard(collection.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                {/* Background Image */}
                <div className="relative h-96">
                  <img
                    src={collection.image}
                    alt={collection.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  />

                  {/* Gradient Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${collection.gradient} opacity-80 group-hover:opacity-90 transition-opacity duration-500`}
                  ></div>

                  {/* Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
                    <div className="flex justify-between items-start">
                      <span
                        className={`${collection.badgeColor} text-white text-xs font-semibold px-3 py-1 rounded-full`}
                      >
                        {collection.badge}
                      </span>
                      <IconComponent className="w-8 h-8 text-white/80" />
                    </div>

                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      <p className="text-sm opacity-90 mb-2">
                        {collection.subtitle}
                      </p>
                      <h3 className="text-3xl font-bold mb-3">
                        {collection.title}
                      </h3>
                      <p className="text-sm opacity-90 mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                        {collection.description}
                      </p>

                      <div className="flex items-center justify-between">
                        <div>
                          <div className="text-lg font-semibold">
                            {collection.price}
                          </div>
                          <div className="text-xs opacity-75">
                            {collection.products} products
                          </div>
                        </div>

                        <button className="flex items-center space-x-2 bg-white/20 backdrop-blur-sm hover:bg-white/30 px-4 py-2 rounded-full transition-all duration-300 transform hover:scale-105">
                          <span className="text-sm font-medium">Explore</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Floating Elements */}
                  {hoveredCard === collection.id && (
                    <div className="absolute top-4 right-4 animate-ping">
                      <div className="w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default Collections;
