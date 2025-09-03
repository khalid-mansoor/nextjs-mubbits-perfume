"use client";
import RatingStars from "@/app/sections/productsSections/RatingStars";
import Image from "next/image";
import TagBadge from "../badges/TagBadges";
const ProductCardGrid = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden group">
      {/* Image */}
      <div className="relative">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={400}
          className="w-full h-64 object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        {/* Tags */}
        <div className="absolute top-3 left-3 flex gap-2">
          {product.tags?.map((tag, idx) => (
            <TagBadge key={idx} label={tag} />
          ))}
        </div>
      </div>
      {/* Info */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 truncate">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500">{product.brand}</p>
        <div className="flex items-center mt-2">
          <RatingStars rating={product.rating} />
          <span className="ml-2 text-sm text-gray-400">({product.rating})</span>
        </div>
        <div className="flex items-center justify-between mt-4">
          <span className="text-lg font-bold text-gray-900">
            ${product.price}
          </span>
          <button className="px-3 py-1.5 bg-pink-600 text-white rounded-lg text-sm hover:bg-pink-700 transition-colors">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
export default ProductCardGrid;
