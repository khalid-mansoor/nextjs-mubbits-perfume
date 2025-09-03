"use client";
import React, { useState } from "react";
import {
  Search,
  ShoppingBag,
  User,
  Heart,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";
const NavBar = () => {
  const router = useRouter();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const categories = [
    {
      name: "Women",
      subcategories: ["Floral", "Oriental", "Fresh", "Woody", "Citrus"],
    },
    {
      name: "Men",
      subcategories: ["Woody", "Fresh", "Oriental", "Aromatic", "Citrus"],
    },
    {
      name: "Unisex",
      subcategories: ["Niche", "Designer", "Artisan", "Limited Edition"],
    },
  ];
  const handleDropdown = (categoryName) => {
    setActiveDropdown(activeDropdown === categoryName ? null : categoryName);
  };
  return (
    <nav className="bg-white shadow-lg border-b border-gray-100 sticky top-0 z-50">
      {/* Top announcement bar */}
      <div className="bg-gradient-to-r from-[#2D004D] to-[#54007B] text-white text-center py-2 text-sm">
        <p className="font-medium">
          Free shipping on orders over $75 • New arrivals weekly ✨
        </p>
      </div>
      {/* Main navbar */}
      <div className=" px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">MP</span>
              </div>
            </div>
          </div>
          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {categories.map((category) => (
              <div
                key={category.name}
                className="relative group"
                onMouseEnter={() => setActiveDropdown(category.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <button
                  className="flex items-center space-x-1 text-gray-700 hover:text-rose-600 transition-colors duration-200 font-medium"
                  onClick={() => router.push(`/products`)}
                >
                  <span>{category.name}</span>
                </button>
              </div>
            ))}
            <a
              href="#"
              className="text-gray-700 hover:text-rose-600 transition-colors duration-200 font-medium"
            >
              Collections
            </a>
            <Link
              href="/brands"
              className="text-gray-700 hover:text-rose-600 transition-colors duration-200 font-medium"
            >
              Brands
            </Link>
            <a
              href="#"
              className="text-gray-700 hover:text-rose-600 transition-colors duration-200 font-medium"
            >
              Sale
            </a>
          </div>
          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-lg mx-8">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search for perfumes, brands..."
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-full focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent transition-all duration-200"
              />
              <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
            </div>
          </div>
          {/* Right side icons */}
          <div className="flex items-center space-x-4">
            {/* Search icon for mobile */}
            <button className="md:hidden p-2 text-gray-700 hover:text-rose-600 transition-colors duration-200">
              <Search className="w-5 h-5" />
            </button>
            {/* User account */}
            <Link
              href="/my-account"
              className="p-2 text-gray-700 hover:text-rose-600 transition-colors duration-200 relative group"
            >
              <User className="w-5 h-5" />
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                Account
              </span>
            </Link>
            {/* Wishlist */}
            <button className="p-2 text-gray-700 hover:text-rose-600 transition-colors duration-200 relative group">
              <Heart className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                2
              </span>
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                Wishlist
              </span>
            </button>
            {/* Shopping bag */}
            <button className="p-2 text-gray-700 hover:text-rose-600 transition-colors duration-200 relative group">
              <ShoppingBag className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                3
              </span>
              <span className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                Cart
              </span>
            </button>
            {/* Mobile menu button */}
            <button
              className="md:hidden p-2 text-gray-700 hover:text-rose-600 transition-colors duration-200"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200 bg-white">
            <div className="px-4 py-6 space-y-4">
              {/* Mobile search */}
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for perfumes, brands..."
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-500 focus:border-transparent"
                />
                <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400" />
              </div>
              {/* Mobile navigation links */}
              {categories.map((category) => (
                <div key={category.name}>
                  <button
                    className="flex items-center justify-between w-full py-2 text-left text-gray-700 hover:text-rose-600 transition-colors duration-200 font-medium"
                    onClick={() => handleDropdown(category.name)}
                  >
                    <span>{category.name}</span>
                    <ChevronDown
                      className={`w-4 h-4 transform transition-transform duration-200 ${
                        activeDropdown === category.name ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {activeDropdown === category.name && (
                    <div className="pl-4 space-y-2 mt-2">
                      {category.subcategories.map((subcategory) => (
                        <a
                          key={subcategory}
                          href="#"
                          className="block py-1 text-sm text-gray-600 hover:text-rose-600 transition-colors duration-150"
                        >
                          {subcategory}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <a
                href="#"
                className="block py-2 text-gray-700 hover:text-rose-600 transition-colors duration-200 font-medium"
              >
                Collections
              </a>
              <a
                href="#"
                className="block py-2 text-gray-700 hover:text-rose-600 transition-colors duration-200 font-medium"
              >
                Brands
              </a>
              <a
                href="#"
                className="block py-2 text-gray-700 hover:text-rose-600 transition-colors duration-200 font-medium"
              >
                Sale
              </a>
              {/* Mobile account links */}
              <div className="border-t border-gray-200 pt-4 space-y-2">
                <a
                  href="#"
                  className="block py-2 text-gray-700 hover:text-rose-600 transition-colors duration-200"
                >
                  My Account
                </a>
                <a
                  href="#"
                  className="block py-2 text-gray-700 hover:text-rose-600 transition-colors duration-200"
                >
                  Wishlist (2)
                </a>
                <a
                  href="#"
                  className="block py-2 text-gray-700 hover:text-rose-600 transition-colors duration-200"
                >
                  Shopping Bag (3)
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
export default NavBar;
