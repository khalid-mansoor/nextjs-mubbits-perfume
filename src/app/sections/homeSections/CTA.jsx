import { Sparkles } from "lucide-react";
import React from "react";

const CTA = () => {
  return (
    <section className="max-w-7xl mx-auto">
      <div className="text-center bg-gradient-to-r from-rose-600 to-pink-600 rounded-3xl p-12 text-white">
        <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-80" />
        <h3 className="text-3xl font-bold mb-4">
          Can't Find Your Perfect Scent?
        </h3>
        <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
          Take our fragrance quiz and let our experts help you discover your
          signature scent
        </p>
        <button className="bg-white text-rose-600 px-8 py-4 rounded-full font-semibold hover:bg-rose-50 transition-colors duration-300 transform hover:scale-105">
          Take Fragrance Quiz
        </button>
      </div>
    </section>
  );
};

export default CTA;
