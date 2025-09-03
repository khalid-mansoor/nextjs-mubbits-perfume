"use client";
import Image from "next/image";
import TagBadge from "../badges/TagBadges";
import RatingStars from "@/app/sections/productsSections/RatingStars";
const ProductCardList = ({ product }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden flex flex-col md:flex-row">
      {/* Image */}
      <div className="relative md:w-1/3 w-full">
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={300}
          className="w-full h-48 md:h-full object-cover"
        />
        {/* Tags */}
        <div className="absolute top-3 left-3 flex gap-2">
          {product.tags?.map((tag, idx) => (
            <TagBadge key={idx} label={tag} />
          ))}
        </div>
      </div>
      {/* Info */}
      <div className="flex-1 p-4 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-semibold text-gray-900">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500">{product.brand}</p>
          <div className="flex items-center mt-2">
            <RatingStars rating={product.rating} />
            <span className="ml-2 text-sm text-gray-400">
              ({product.rating})
            </span>
          </div>
          <p className="mt-3 text-gray-600 text-sm leading-relaxed line-clamp-3">
            {product.description}
          </p>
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
export default ProductCardList;
