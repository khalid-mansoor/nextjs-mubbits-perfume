"use client";

import ProductCardGrid from "@/app/ui/cards/ProductCardGrid";
import ProductCardList from "@/app/ui/cards/ProductCardList";
import { Sparkles } from "lucide-react";

const ProductList = ({ products, viewMode }) => {
  return (
    <div className="flex-1">
      {/* Results Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center space-x-4">
          <h2 className="text-xl font-semibold text-gray-900">
            {products.length} Products
          </h2>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Sparkles className="w-4 h-4" />
            <span>Premium Collection</span>
          </div>
        </div>
      </div>

      {/* Grid / List */}
      <div
        className={
          viewMode === "grid"
            ? "grid sm:grid-cols-2 xl:grid-cols-3 gap-6"
            : "space-y-6"
        }
      >
        {products?.map((product) =>
          viewMode === "grid" ? (
            <ProductCardGrid key={product.id} product={product} />
          ) : (
            <ProductCardList key={product.id} product={product} />
          )
        )}
      </div>

      {/* Load More */}
      <div className="text-center mt-12">
        <button className="bg-gradient-to-r from-rose-600 to-pink-600 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transition-all transform hover:scale-105">
          Load More Products
        </button>
      </div>
    </div>
  );
};

export default ProductList;
