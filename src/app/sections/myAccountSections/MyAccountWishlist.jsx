"use client";
import WishlistCard from "@/app/ui/cards/WishlistCard";
import { wishlistItems } from "@/data";
import { Heart } from "lucide-react";
const MyAccountWishlist = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold flex items-center gap-2">
        <Heart className="w-5 h-5 text-rose-600" /> My Wishlist
      </h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-1 gap-6">
        {wishlistItems.map((item) => (
          <WishlistCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
};
export default MyAccountWishlist;
