"use client";
import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";
const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#2D004D] to-[#54007B] text-white pt-12 pb-6 mt-12">
      {/* Top Footer */}
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div>
          <Link
            href="/"
            className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent"
          >
            Mubbits Perfume
          </Link>
          <p className="text-sm mt-4 text-gray-300">
            Where elegance meets aroma. Discover your signature scent from our
            curated luxury collections.
          </p>
          <div className="flex space-x-3 mt-4">
            <Link
              href="#"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-pink-500 hover:bg-pink-400 transition"
            >
              <Facebook size={16} />
            </Link>
            <Link
              href="#"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-pink-500 hover:bg-pink-400 transition"
            >
              <Instagram size={16} />
            </Link>
            <Link
              href="#"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-pink-500 hover:bg-pink-400 transition"
            >
              <Twitter size={16} />
            </Link>
            <Link
              href="#"
              className="w-8 h-8 flex items-center justify-center rounded-full bg-pink-500 hover:bg-pink-400 transition"
            >
              <Linkedin size={16} />
            </Link>
          </div>
        </div>
        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <Link href="/products" className="hover:text-pink-400 transition">
                Women
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-pink-400 transition">
                Men
              </Link>
            </li>
            <li>
              <Link href="/products" className="hover:text-pink-400 transition">
                Unisex
              </Link>
            </li>
            <li>
              <Link href="/register" className="hover:text-pink-400 transition">
                Create account
              </Link>
            </li>
            <li>
              <Link href="/brands" className="hover:text-pink-400 transition">
                Brands
              </Link>
            </li>
          </ul>
        </div>
        {/* Customer Support */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Customer Support</h3>
          <ul className="space-y-2 text-gray-300">
            <li>
              <Link
                href="/contact-us"
                className="hover:text-pink-400 transition"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-pink-400 transition">
                Shipping & Returns
              </Link>
            </li>
            <li>
              <Link href="/faqs" className="hover:text-pink-400 transition">
                FAQs
              </Link>
            </li>
            <li>
              <Link
                href="/privacy-policy"
                className="hover:text-pink-400 transition"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/terms-of-service"
                className="hover:text-pink-400 transition"
              >
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
        {/* Newsletter */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Newsletter</h3>
          <p className="text-sm text-gray-300 mb-4">
            Sign up to receive exclusive offers & fragrance tips.
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-4 py-2 rounded-l-full bg-purple-900 text-white placeholder-gray-400 focus:outline-none w-full"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-r-full bg-pink-500 hover:bg-pink-400 transition"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>
      {/* Bottom Footer */}
      <div className="border-t border-purple-700 mt-8 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} Mubbits Perfume. All rights reserved.
      </div>
    </footer>
  );
};
export default Footer;
