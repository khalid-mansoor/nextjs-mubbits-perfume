"use client";
import { Crown, Sparkles, Award, Heart } from "lucide-react";

const BrandStats = () => {
  return (
    <div className="bg-gradient-to-r from-rose-600 to-pink-600 rounded-3xl p-12 text-white text-center mb-16">
      <h3 className="text-3xl font-bold mb-8">
        Why Choose Our Brand Partners?
      </h3>

      <div className="grid md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto">
            <Crown className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-semibold">Heritage</h4>
          <p className="text-sm opacity-90">
            Centuries of perfume-making tradition
          </p>
        </div>

        <div className="space-y-3">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto">
            <Sparkles className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-semibold">Quality</h4>
          <p className="text-sm opacity-90">
            Only the finest ingredients and craftsmanship
          </p>
        </div>

        <div className="space-y-3">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto">
            <Award className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-semibold">Awards</h4>
          <p className="text-sm opacity-90">
            Internationally recognized excellence
          </p>
        </div>

        <div className="space-y-3">
          <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center mx-auto">
            <Heart className="w-8 h-8" />
          </div>
          <h4 className="text-xl font-semibold">Passion</h4>
          <p className="text-sm opacity-90">Created with love and dedication</p>
        </div>
      </div>
    </div>
  );
};

export default BrandStats;
