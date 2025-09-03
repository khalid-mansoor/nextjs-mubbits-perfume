import ProductCard from "@/app/ui/cards/ProductCard";
import { featuredProducts } from "@/data";
import { ArrowRight } from "lucide-react";
import React from "react";

const FeatureProducts = () => {
  return (
    <section className="max-w-7xl mx-auto py-12">
      <div className="mb-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">
              Best Sellers
            </h3>
            <p className="text-gray-600">
              Most loved fragrances by our customers
            </p>
          </div>
          <button className="flex items-center space-x-2 text-rose-600 hover:text-rose-700 font-semibold transition-colors duration-200">
            <span>View All</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureProducts;
