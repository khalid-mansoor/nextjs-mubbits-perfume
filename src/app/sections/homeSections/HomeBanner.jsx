"use client";
import React, { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight, Star, Sparkles, Play } from "lucide-react";
import { BANNERS } from "@/data";

const NavigationArrows = ({ prevSlide, nextSlide }) => (
  <>
    <button
      onClick={prevSlide}
      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full p-3 transition"
    >
      <ChevronLeft className="w-6 h-6 text-white" />
    </button>
    <button
      onClick={nextSlide}
      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full p-3 transition"
    >
      <ChevronRight className="w-6 h-6 text-white" />
    </button>
  </>
);

const SlideIndicators = ({ total, current, goToSlide }) => (
  <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-2">
    {Array.from({ length: total }).map((_, index) => (
      <button
        key={index}
        onClick={() => goToSlide(index)}
        className={`w-3 h-3 rounded-full transition-all ${
          index === current
            ? "bg-white scale-125"
            : "bg-white/50 hover:bg-white/75"
        }`}
      />
    ))}
  </div>
);

const BannerSlide = ({ banner, onPlay, isPlaying }) => (
  <div
    className={`relative h-[600px] bg-gradient-to-br ${banner.bgGradient} transition-all duration-1000`}
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
      <div className="grid lg:grid-cols-2 gap-12 items-center h-full">
        {/* Left */}
        <div className={`${banner.textColor} space-y-6 animate-fade-in`}>
          <div className="inline-flex items-center bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 text-sm font-medium">
            <Sparkles className="w-4 h-4 mr-2" />
            <span>New Arrival</span>
          </div>
          <h2 className="text-sm font-medium uppercase opacity-90">
            {banner.subtitle}
          </h2>
          <h1 className="text-5xl lg:text-6xl font-bold">{banner.title}</h1>
          <p className="text-lg opacity-90 max-w-md">{banner.description}</p>
          <div className="flex items-center space-x-2">
            <span className="text-2xl font-bold">{banner.price}</span>
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-current text-yellow-400"
                />
              ))}
              <span className="text-sm opacity-75 ml-2">(4.9/5)</span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <button
              className={`px-8 py-4 rounded-full font-semibold transition ${banner.buttonStyle}`}
            >
              Shop Collection
            </button>
            <button
              className="flex items-center space-x-2 px-8 py-4 rounded-full border-2 border-white/30 backdrop-blur-sm hover:bg-white/10 transition"
              onClick={onPlay}
            >
              <Play className="w-5 h-5" />
              <span>{isPlaying ? "Pause Story" : "Watch Story"}</span>
            </button>
          </div>
        </div>

        {/* Right */}
        <div className="relative">
          <img
            src={banner.image}
            alt={banner.title}
            className="w-full h-96 lg:h-[500px] object-cover rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-700"
          />
        </div>
      </div>
    </div>
  </div>
);

export default function HomeBanner() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % BANNERS.length);
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + BANNERS.length) % BANNERS.length);
  }, []);

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, [nextSlide]);

  return (
    <div className="relative overflow-hidden">
      <BannerSlide
        banner={BANNERS[currentSlide]}
        onPlay={() => setIsPlaying((p) => !p)}
        isPlaying={isPlaying}
      />
      <NavigationArrows prevSlide={prevSlide} nextSlide={nextSlide} />
      <SlideIndicators
        total={BANNERS.length}
        current={currentSlide}
        goToSlide={setCurrentSlide}
      />
    </div>
  );
}
