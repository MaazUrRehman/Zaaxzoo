import { Link } from '@inertiajs/react';
import React, { useState, useEffect } from 'react';

const ProductSectionDark = ({ products, categories }) => {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [filteredProducts, setFilteredProducts] = useState(products || []);
    const [activeSort, setActiveSort] = useState('newest');

    // Filter products when category changes
    useEffect(() => {
        if (selectedCategory && selectedCategory !== 'all') {
            const filtered = (products || []).filter(product => {
                const productBrand = product.brand_name?.toString().toLowerCase().trim();
                const categoryTitle = selectedCategory.toLowerCase().trim();
                return productBrand === categoryTitle;
            });
            setFilteredProducts(filtered);
        } else {
            const allProducts = products || [];
            const sortedProducts = [...allProducts].sort((a, b) => 
                new Date(b.created_at || 0) - new Date(a.created_at || 0)
            );
            setFilteredProducts(sortedProducts);
        }
    }, [selectedCategory, products]);

    const handleCategoryClick = (categoryTitle) => {
        if (categoryTitle === 'all' || !categoryTitle) {
            setSelectedCategory(null);
        } else {
            setSelectedCategory(categoryTitle);
        }
    };

    const getProductCountByCategory = (categoryTitle) => {
        if (categoryTitle === 'all') {
            return products?.length || 0;
        }
        return (products || []).filter(product => 
            product.brand_name?.toString().toLowerCase().trim() === categoryTitle.toLowerCase().trim()
        ).length;
    };

    const getImageUrl = (imagePath) => {
        if (!imagePath) {
            return 'https://via.placeholder.com/300x200/1f2937/9ca3af?text=No+Image';
        }
        if (imagePath.startsWith('http')) {
            return imagePath;
        }
        if (imagePath.startsWith('assets/')) {
            return `/${imagePath}`;
        }
        if (!imagePath.includes('/')) {
            return `/assets/products/${imagePath}`;
        }
        if (imagePath.includes('\\')) {
            const normalizedPath = imagePath.replace(/\\/g, '/');
            return `/${normalizedPath}`;
        }
        return `/${imagePath}`;
    };

    const getProductImage = (product) => {
        if (product.images && Array.isArray(product.images) && product.images.length > 0) {
            return getImageUrl(product.images[0]);
        }
        return getImageUrl(product.images);
    };

    const sortProducts = (sortType) => {
        setActiveSort(sortType);
        const sorted = [...filteredProducts];
        
        switch (sortType) {
            case 'price-low':
                sorted.sort((a, b) => (a.price || 0) - (b.price || 0));
                break;
            case 'price-high':
                sorted.sort((a, b) => (b.price || 0) - (a.price || 0));
                break;
            case 'name':
                sorted.sort((a, b) => a.product_name?.localeCompare(b.product_name));
                break;
            default:
                sorted.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
        }
        setFilteredProducts(sorted);
    };

    return (
        <section className="bg-gradient-to-br from-gray-900 to-black py-16">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header Section */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl lg:text-5xl font-bold text-white mb-4">
                        Premium <span className="text-[#F37C2F]">Collection</span>
                    </h1>
                    <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                        Explore our exclusive range of premium products crafted with excellence
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar - Black Theme */}
                    <aside className="lg:col-span-1">
                        <div className="bg-gray-800 rounded-2xl shadow-2xl border border-gray-700 p-6 sticky top-6">
                            {/* Categories */}
                            <div className="mb-8">
                                <h3 className="text-2xl font-bold text-white mb-6 pb-3 border-b-2 border-[#F37C2F]">
                                    Categories
                                </h3>
                                <ul className="space-y-3">
                                    <li 
                                        className={`flex justify-between items-center cursor-pointer transition-all p-4 rounded-xl ${
                                            !selectedCategory 
                                                ? 'bg-[#F37C2F] text-white shadow-lg transform scale-105' 
                                                : 'bg-gray-700 hover:bg-gray-600 hover:shadow-md'
                                        }`}
                                        onClick={() => handleCategoryClick('all')}
                                    >
                                        <span className="font-semibold">All Categories</span>
                                        <span className={`text-sm px-2 py-1 rounded-full ${
                                            !selectedCategory ? 'bg-white text-[#F37C2F]' : 'bg-gray-600 text-gray-200'
                                        }`}>
                                            {products?.length || 0}
                                        </span>
                                    </li>
                                    {categories?.map((category) => {
                                        const productCount = getProductCountByCategory(category.title);
                                        return (
                                            <li 
                                                key={category.id}
                                                className={`flex justify-between items-center cursor-pointer transition-all p-4 rounded-xl ${
                                                    selectedCategory === category.title 
                                                        ? 'bg-[#F37C2F] text-white shadow-lg transform scale-105' 
                                                        : 'bg-gray-700 hover:bg-gray-600 hover:shadow-md'
                                                }`}
                                                onClick={() => handleCategoryClick(category.title)}
                                            >
                                                <span className="font-semibold">{category.title}</span>
                                                <span className={`text-sm px-2 py-1 rounded-full ${
                                                    selectedCategory === category.title ? 'bg-white text-[#F37C2F]' : 'bg-gray-600 text-gray-200'
                                                }`}>
                                                    {productCount}
                                                </span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            {/* Sort Options */}
                            <div className="mb-8">
                                <h4 className="text-lg font-semibold text-white mb-4">Sort By</h4>
                                <div className="space-y-2">
                                    {[
                                        { id: 'newest', label: 'Newest First' },
                                        { id: 'price-low', label: 'Price: Low to High' },
                                        { id: 'price-high', label: 'Price: High to Low' },
                                        { id: 'name', label: 'Name A-Z' }
                                    ].map((sort) => (
                                        <button
                                            key={sort.id}
                                            onClick={() => sortProducts(sort.id)}
                                            className={`w-full text-left px-4 py-3 rounded-lg transition-all ${
                                                activeSort === sort.id
                                                    ? 'bg-[#F37C2F] text-white shadow-md'
                                                    : 'bg-gray-700 hover:bg-gray-600 text-gray-200'
                                            }`}
                                        >
                                            {sort.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Certifications */}
                            <div className="border-t border-gray-700 pt-6">
                                <h4 className="text-lg font-semibold text-white mb-4">Certifications</h4>
                                <div className="space-y-4">
                                    <div className="bg-gradient-to-r from-[#F37C2F] to-orange-600 p-4 rounded-xl text-white text-center shadow-lg">
                                        <div className="text-2xl font-bold mb-2">ISO 9001</div>
                                        <div className="text-sm opacity-90">Quality Certified</div>
                                    </div>
                                    <div className="bg-gradient-to-r from-gray-900 to-black p-4 rounded-xl border border-gray-700 text-white text-center shadow-lg">
                                        <div className="text-2xl font-bold mb-2">Premium+</div>
                                        <div className="text-sm opacity-90">Elite Quality</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div className="lg:col-span-3">
                        {/* Results Header */}
                        <div className="bg-gray-800 rounded-2xl shadow-2xl p-6 mb-8 border border-gray-700">
                            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                                <h2 className="text-3xl font-bold text-white mb-4 lg:mb-0">
                                    {selectedCategory ? `${selectedCategory}` : 'All Products'} 
                                    <span className="text-[#F37C2F] text-lg ml-2">
                                        ({filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'})
                                    </span>
                                </h2>
                                {selectedCategory && (
                                    <button
                                        onClick={() => setSelectedCategory(null)}
                                        className="bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-xl font-semibold transition-all hover:shadow-lg border border-gray-600"
                                    >
                                        ← View All
                                    </button>
                                )}
                            </div>
                        </div>

                        {filteredProducts.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                {filteredProducts.map((product) => (
                                    <div
                                        key={product.id}
                                        className="group bg-gray-800 rounded-2xl shadow-2xl hover:shadow-2xl border border-gray-700 hover:border-[#F37C2F] transition-all duration-500 overflow-hidden"
                                    >
                                        <div className="relative overflow-hidden">
                                            <div className="aspect-w-16 aspect-h-12 bg-gray-700">
                                                <img
                                                    src={getProductImage(product)}
                                                    alt={product.product_name}
                                                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                                                    onError={(e) => {
                                                        e.target.src = 'https://via.placeholder.com/300x200/1f2937/9ca3af?text=No+Image';
                                                    }}
                                                />
                                            </div>
                                            <div className="absolute top-4 left-4">
                                                <span className="bg-[#F37C2F] text-white text-xs px-3 py-2 rounded-full font-bold shadow-lg">
                                                    {product.brand_name}
                                                </span>
                                            </div>
                                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-500"></div>
                                        </div>
                                        <div className="p-6">
                                            <h3 className="text-xl font-bold text-white group-hover:text-[#F37C2F] transition-colors duration-300 mb-3 line-clamp-2">
                                                {product.product_name}
                                            </h3>
                                            {product.description && (
                                                <p className="text-gray-300 text-sm mb-4 line-clamp-2 leading-relaxed">
                                                    {product.description}
                                                </p>
                                            )}
                                            <div className="flex items-center justify-between">
                                                <span className="text-2xl font-bold text-[#F37C2F]">
                                                    {product.price ? `$${product.price}` : 'Contact for Price'}
                                                </span>
                                                <Link
                                                    href='#'
                                                    className="bg-[#F37C2F] text-white px-6 py-3 rounded-xl font-semibold hover:bg-orange-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                                                >
                                                    View Details
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16 bg-gray-800 rounded-2xl shadow-2xl border border-gray-700">
                                <div className="text-8xl mb-6 text-gray-500">📦</div>
                                <h3 className="text-2xl font-bold text-white mb-4">
                                    No Products Found
                                </h3>
                                <p className="text-gray-400 text-lg mb-6 max-w-md mx-auto">
                                    {selectedCategory 
                                        ? `We couldn't find any products in "${selectedCategory}" category.`
                                        : 'No products are currently available.'
                                    }
                                </p>
                                {selectedCategory && (
                                    <button
                                        onClick={() => setSelectedCategory(null)}
                                        className="bg-[#F37C2F] text-white px-8 py-4 rounded-xl font-semibold hover:bg-orange-600 transform hover:scale-105 transition-all shadow-lg"
                                    >
                                        Explore All Products
                                    </button>
                                )}
                            </div>
                        )}

                        {/* Pagination */}
                        {filteredProducts.length > 0 && (
                            <div className="flex justify-center items-center mt-12 space-x-3">
                                <button className="px-6 py-3 bg-[#F37C2F] text-white rounded-xl hover:bg-orange-600 transform hover:scale-105 transition-all font-semibold shadow-lg">
                                    1
                                </button>
                                <button className="px-6 py-3 bg-gray-700 text-gray-200 rounded-xl hover:bg-gray-600 hover:shadow-md transition-all font-semibold border border-gray-600">
                                    2
                                </button>
                                <button className="px-6 py-3 bg-gray-700 text-gray-200 rounded-xl hover:bg-gray-600 hover:shadow-md transition-all font-semibold border border-gray-600">
                                    3
                                </button>
                                <button className="px-6 py-3 bg-gray-700 text-gray-200 rounded-xl hover:bg-gray-600 hover:shadow-md transition-all font-semibold border border-gray-600">
                                    ›
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductSectionDark;