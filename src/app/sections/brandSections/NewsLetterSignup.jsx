"use client";
import { Sparkles } from "lucide-react";

const NewsletterSignup = () => {
  return (
    <div className="bg-white rounded-3xl shadow-lg p-12 text-center">
      <Sparkles className="w-12 h-12 text-rose-600 mx-auto mb-6" />
      <h3 className="text-3xl font-bold text-gray-900 mb-4">
        Stay in the Know
      </h3>
      <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
        Be the first to discover new brand partnerships, exclusive releases, and
        limited edition collections
      </p>

      <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
        <input
          type="email"
          placeholder="Enter your email"
          className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
        />
        <button className="bg-gradient-to-r from-rose-600 to-pink-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-lg transition-all duration-300 transform hover:scale-105">
          Subscribe
        </button>
      </div>
    </div>
  );
};

export default NewsletterSignup;
