'use client'
import FilterOverlayMobile from '@/app/sections/productsSections/FilterOverlayMobile';
import FiltersSidebar from '@/app/sections/productsSections/FilterSidebar';
import FragranceHeader from '@/app/sections/productsSections/FragranceHeader';
import ProductList from '@/app/sections/productsSections/ProductList';
import { products } from '@/data';
import { useState } from 'react';


const Page = () => {
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const [viewMode, setViewMode] = useState('grid');
    const [sortBy, setSortBy] = useState('featured');
    const [filters, setFilters] = useState({
        priceRange: [0, 500],
        categories: [],
        brands: [],
        notes: [],
        size: [],
        rating: 0
    });
    const [expandedSections, setExpandedSections] = useState({
        category: true,
        brand: true,
        notes: false,
        price: true,
        size: false
    });

    const filterOptions = {
        categories: ["Women", "Men", "Unisex"],
        brands: ["Luxé Signature", "Midnight Collection", "Fresh Botanicals", "Royal Essence", "Nature's Call"],
        notes: ["Rose", "Vanilla", "Sandalwood", "Black Pepper", "Leather", "Amber"],
        sizes: ["30ml", "50ml", "75ml", "100ml"]
    };

    const toggleSection = (section) =>
        setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white">
            <FragranceHeader
                viewMode={viewMode}
                setViewMode={setViewMode}
                sortBy={sortBy}
                setSortBy={setSortBy}
            />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-8">
                {/* Sidebar Filters */}
                <FiltersSidebar
                    isFilterOpen={isFilterOpen}
                    setIsFilterOpen={setIsFilterOpen}
                    filters={filters}
                    setFilters={setFilters}
                    filterOptions={filterOptions}
                    expandedSections={expandedSections}
                    toggleSection={toggleSection}
                />

                {/* Product List */}
                <ProductList products={products} viewMode={viewMode} />

            </div>

            {/* Mobile Overlay */}
            {isFilterOpen && (
                <FilterOverlayMobile
                    setIsFilterOpen={setIsFilterOpen}
                    filterOptions={filterOptions}
                    filters={filters}
                    setFilters={setFilters}
                    expandedSections={expandedSections}
                    toggleSection={toggleSection}
                />
            )}
        </div>
    );
};

export default Page;
