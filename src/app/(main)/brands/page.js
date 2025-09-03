'use client'
import BrandStats from '@/app/sections/brandSections/BrandsStats';
import FeaturedBrandHero from '@/app/sections/brandSections/FeaturedBrandHero';
import NewsletterSignup from '@/app/sections/brandSections/NewsLetterSignup';
import ResultsHeader from '@/app/sections/brandSections/ResultsHeader';
import SearchAndFilters from '@/app/sections/brandSections/SearchAndFilters';
import BrandCard from '@/app/ui/cards/BrandCard';
import DecorativeBackground from '@/app/ui/DecorativeBackground';
import {
    Crown,
    Leaf,
    Sparkles,
    Zap
} from 'lucide-react';
import { useEffect, useState } from 'react';

const page = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [sortBy, setSortBy] = useState('popularity');
    const [featuredBrandIndex, setFeaturedBrandIndex] = useState(0);

    const brands = [
        {
            id: 1,
            name: "Luxé Signature",
            tagline: "Timeless Elegance Since 1892",
            description: "French luxury perfume house renowned for creating sophisticated fragrances using the finest ingredients from Grasse.",
            logo: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=200&h=200&fit=crop",
            coverImage: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&h=400&fit=crop",
            country: "France",
            founded: 1892,
            category: "luxury",
            productsCount: 42,
            rating: 4.9,
            reviews: 1847,
            isExclusive: true,
            icon: Crown,
            gradient: "from-purple-600 via-pink-600 to-rose-600",
            bestseller: "Rose Imperium",
            priceRange: "$150 - $400"
        },
        {
            id: 2,
            name: "Fresh Botanicals",
            tagline: "Nature's Pure Essence",
            description: "Eco-conscious brand creating sustainable fragrances with organic botanicals and zero-waste packaging.",
            logo: "https://images.unsplash.com/photo-1594736797933-d0ca6ce80e25?w=200&h=200&fit=crop",
            coverImage: "https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?w=800&h=400&fit=crop",
            country: "USA",
            founded: 2018,
            category: "natural",
            productsCount: 28,
            rating: 4.7,
            reviews: 892,
            isExclusive: false,
            icon: Leaf,
            gradient: "from-green-500 via-emerald-500 to-teal-600",
            bestseller: "Ocean Mist",
            priceRange: "$75 - $180"
        },
        {
            id: 3,
            name: "Midnight Collection",
            tagline: "Dark Luxury Redefined",
            description: "Bold and mysterious fragrances for those who dare to be different. Crafted in small batches with rare ingredients.",
            logo: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=200&h=200&fit=crop",
            coverImage: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=800&h=400&fit=crop",
            country: "Italy",
            founded: 2010,
            category: "niche",
            productsCount: 16,
            rating: 4.8,
            reviews: 654,
            isExclusive: true,
            icon: Zap,
            gradient: "from-gray-900 via-purple-900 to-indigo-900",
            bestseller: "Velvet Noir",
            priceRange: "$120 - $350"
        },
        {
            id: 4,
            name: "Royal Essence",
            tagline: "Majestic Fragrances",
            description: "Heritage brand creating opulent fragrances inspired by royal courts and ancient traditions.",
            logo: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=200&h=200&fit=crop",
            coverImage: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&h=400&fit=crop",
            country: "England",
            founded: 1745,
            category: "luxury",
            productsCount: 38,
            rating: 4.9,
            reviews: 2156,
            isExclusive: true,
            icon: Crown,
            gradient: "from-amber-600 via-orange-600 to-red-600",
            bestseller: "Golden Amber",
            priceRange: "$200 - $500"
        },
        {
            id: 5,
            name: "Urban Pulse",
            tagline: "Modern City Vibes",
            description: "Contemporary fragrances for the modern urbanite. Clean, fresh, and energizing scents for everyday luxury.",
            logo: "https://images.unsplash.com/photo-1588405748880-12d1d2a59d75?w=200&h=200&fit=crop",
            coverImage: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=800&h=400&fit=crop",
            country: "Germany",
            founded: 2015,
            category: "contemporary",
            productsCount: 24,
            rating: 4.6,
            reviews: 743,
            isExclusive: false,
            icon: Zap,
            gradient: "from-blue-600 via-cyan-600 to-teal-600",
            bestseller: "City Lights",
            priceRange: "$65 - $150"
        },
        {
            id: 6,
            name: "Artisan Craft",
            tagline: "Handcrafted Excellence",
            description: "Small-batch artisan perfumes created by master perfumers using traditional techniques and rare ingredients.",
            logo: "https://images.unsplash.com/photo-1563170351-be82bc888aa4?w=200&h=200&fit=crop",
            coverImage: "https://images.unsplash.com/photo-1594736797933-d0ca6ce80e25?w=800&h=400&fit=crop",
            country: "Spain",
            founded: 2008,
            category: "artisan",
            productsCount: 19,
            rating: 4.8,
            reviews: 456,
            isExclusive: true,
            icon: Sparkles,
            gradient: "from-rose-600 via-pink-600 to-purple-600",
            bestseller: "Andalusian Rose",
            priceRange: "$110 - $280"
        }
    ];

    const categories = [
        { value: 'all', label: 'All Brands', count: brands.length },
        { value: 'luxury', label: 'Luxury', count: brands.filter(b => b.category === 'luxury').length },
        { value: 'niche', label: 'Niche', count: brands.filter(b => b.category === 'niche').length },
        { value: 'natural', label: 'Natural', count: brands.filter(b => b.category === 'natural').length },
        { value: 'contemporary', label: 'Contemporary', count: brands.filter(b => b.category === 'contemporary').length },
        { value: 'artisan', label: 'Artisan', count: brands.filter(b => b.category === 'artisan').length }
    ];

    const featuredBrands = brands.slice(0, 3);

    useEffect(() => {
        const interval = setInterval(() => {
            setFeaturedBrandIndex((prev) => (prev + 1) % featuredBrands.length);
        }, 4000);
        return () => clearInterval(interval);
    }, []);

    const filteredBrands = brands.filter(brand => {
        const matchesSearch = brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            brand.description.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || brand.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
            {/* Page Header */}
            <div className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="text-center">
                        <div className="inline-flex items-center space-x-2 bg-rose-100 text-rose-600 px-4 py-2 rounded-full text-sm font-medium mb-6">
                            <Sparkles className="w-4 h-4" />
                            <span>Premium Partners</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 mb-6">
                            Discover
                            <span className="bg-gradient-to-r from-rose-600 to-pink-600 bg-clip-text text-transparent"> Brands</span>
                        </h1>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Explore the world's most prestigious perfume houses, from timeless heritage brands to innovative contemporary creators
                        </p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <FeaturedBrandHero
                    brand={featuredBrands[featuredBrandIndex]}
                    featuredBrands={featuredBrands}
                    featuredBrandIndex={featuredBrandIndex}
                    setFeaturedBrandIndex={setFeaturedBrandIndex}
                />
                <SearchAndFilters categories={categories} sortBy={sortBy} setSortBy={setSortBy} searchTerm={searchTerm} setSearchTerm={setSearchTerm} selectedCategory={selectedCategory} setSelectedCategory={setSelectedCategory} />
                <ResultsHeader selectedCategory={selectedCategory} categories={categories} filteredBrands={filteredBrands} />
                <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mb-16">
                    {filteredBrands.map((brand) => (
                        <BrandCard key={brand.id} brand={brand} />
                    ))}
                </div>
                <BrandStats />
                <NewsletterSignup />
            </div>

            <DecorativeBackground />


        </div>
    );
};

export default page;