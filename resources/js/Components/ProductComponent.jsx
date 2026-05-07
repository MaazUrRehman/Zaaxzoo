import { Link } from '@inertiajs/react';
import React, { useState, useEffect } from 'react';
import { getProductUrl } from '@/Helpers/productUrl';

const ProductComponent = ({ products = [], categories = [] }) => {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [filteredProducts, setFilteredProducts] = useState(products || []);
    const [activeSort, setActiveSort] = useState('newest');

    useEffect(() => {
        if (selectedCategory && selectedCategory !== 'all') {
            const filtered = (products || []).filter(product =>
                product.brand_name?.toLowerCase().trim() === selectedCategory.toLowerCase().trim()
            );
            setFilteredProducts(filtered);
        } else {
            const sorted = [...products].sort((a, b) =>
                new Date(b.created_at || 0) - new Date(a.created_at || 0)
            );
            setFilteredProducts(sorted);
        }
    }, [selectedCategory, products]);

    const handleCategoryClick = (categoryTitle) => {
        if (categoryTitle === 'all' || !categoryTitle) {
            setSelectedCategory(null);
        } else {
            setSelectedCategory(categoryTitle);
        }
    };

    const getImageUrl = (imagePath) => {
        if (!imagePath)
            return 'https://via.placeholder.com/300x200/f8fafc/64748b?text=No+Image';
        if (imagePath.startsWith('http')) return imagePath;
        if (imagePath.startsWith('assets/')) return `/${imagePath}`;
        if (!imagePath.includes('/')) return `/assets/products/${imagePath}`;
        if (imagePath.includes('\\'))
            return `/${imagePath.replace(/\\/g, '/')}`;
        return `/${imagePath}`;
    };

    const getProductImage = (product) => {
        if (product.images && Array.isArray(product.images) && product.images.length > 0)
            return getImageUrl(product.images[0]);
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

    // Group products by category
    const groupedProducts = categories.map(category => ({
        ...category,
        products: filteredProducts.filter(p => 
            p.brand_name?.toLowerCase().trim() === category.title.toLowerCase().trim()
        )
    }));

    return (
        <section className="bg-gradient-to-br from-white to-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Our <span className="text-[#6366F1]">Products</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Discover our premium collection of high-quality products designed to meet your needs
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Sidebar */}
                    <aside className="lg:col-span-1">
                        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sticky top-6">
                            <div className="mb-8">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#6366F1]">
                                    Categories
                                </h3>
                                <ul className="space-y-3">
                                    <li
                                        className={`flex justify-between items-center cursor-pointer transition-all p-4 rounded-xl ${
                                            !selectedCategory 
                                                ? 'bg-[#6366F1] text-white shadow-lg transform scale-105'
                                                : 'bg-gray-50 hover:bg-gray-100 hover:shadow-md'
                                        }`}
                                        onClick={() => handleCategoryClick('all')}
                                    >
                                        <span className="font-semibold">All Categories</span>
                                        <span className={`text-sm px-2 py-1 rounded-full ${
                                            !selectedCategory ? 'bg-white text-[#6366F1]' : 'bg-gray-200 text-gray-700'
                                        }`}>
                                            {products.length}
                                        </span>
                                    </li>

                                    {categories.map((category) => (
                                        <li
                                            key={category.id}
                                            className={`flex justify-between items-center cursor-pointer transition-all p-4 rounded-xl ${
                                                selectedCategory === category.title
                                                    ? 'bg-[#6366F1] text-white shadow-lg transform scale-105'
                                                    : 'bg-gray-50 hover:bg-gray-100 hover:shadow-md'
                                            }`}
                                            onClick={() => handleCategoryClick(category.title)}
                                        >
                                            <span className="font-semibold">{category.title}</span>
                                            <span className={`text-sm px-2 py-1 rounded-full ${
                                                selectedCategory === category.title
                                                    ? 'bg-white text-[#6366F1]'
                                                    : 'bg-gray-200 text-gray-700'
                                            }`}>
                                                {products.filter(p => 
                                                    p.brand_name?.toLowerCase().trim() === category.title.toLowerCase().trim()
                                                ).length}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Sorting */}
                            <div className="mb-8">
                                <h4 className="text-lg font-semibold text-gray-900 mb-4">Sort By</h4>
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
                                                    ? 'bg-[#6366F1] text-white shadow-md'
                                                    : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                                            }`}
                                        >
                                            {sort.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Certifications */}
                            <div className="border-t border-gray-200 pt-6">
                                <h4 className="text-lg font-semibold text-gray-900 mb-4">Certifications</h4>
                                <div className="space-y-4">
                                    <div className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] p-4 rounded-xl text-white text-center">
                                        <div className="text-2xl font-bold mb-2">ISO 9001</div>
                                        <div className="text-sm opacity-90">Quality Certified</div>
                                    </div>
                                    <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-4 rounded-xl text-white text-center">
                                        <div className="text-2xl font-bold mb-2">Premium</div>
                                        <div className="text-sm opacity-90">Quality Assured</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </aside>

                    {/* Right: All Products by Category */}
                    <div className="lg:col-span-3 space-y-16">
                        {selectedCategory
                            ? (
                                <div>
                                    <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b-4 border-[#6366F1] pb-3 inline-block">
                                        {selectedCategory}
                                    </h2>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                        {filteredProducts.map(product => (
                                            <ProductCard key={product.id} product={product} getProductImage={getProductImage} />
                                        ))}
                                    </div>
                                </div>
                            )
                            : (
                                groupedProducts.map(category => (
                                    <div key={category.id}>
                                        <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b-4 border-[#6366F1] pb-3 inline-block">
                                            {category.title} 
                                            <span className="text-[#6366F1] text-lg ml-2">
                                                ({category.products.length})
                                            </span>
                                        </h2>
                                        {category.products.length > 0 ? (
                                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                                                {category.products.map(product => (
                                                    <ProductCard key={product.id} product={product} getProductImage={getProductImage} />
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-gray-500 italic">No products in this category.</p>
                                        )}
                                    </div>
                                ))
                            )}
                    </div>
                </div>
            </div>
        </section>
    );
};

const ProductCard = ({ product, getProductImage }) => (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl border border-gray-100 hover:border-[#6366F1] transition-all duration-500 overflow-hidden">
        <div className="relative overflow-hidden">
            <div className="aspect-w-16 aspect-h-12 bg-gray-100">
                <img
                    src={getProductImage(product)}
                    alt={product.product_name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x200/f8fafc/64748b?text=No+Image';
                    }}
                />
            </div>
            <div className="absolute top-4 left-4">
                <span className="bg-[#6366F1] text-white text-xs px-3 py-2 rounded-full font-bold shadow-lg">
                    {product.brand_name}
                </span>
            </div>
        </div>
        <div className="p-6">
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#6366F1] transition-colors duration-300 mb-3 line-clamp-2">
                {product.product_name}
            </h3>
            {product.description && (
                <p className="text-gray-600 text-sm mb-4 line-clamp-2 leading-relaxed">
                    {product.description}
                </p>
            )}
            <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#6366F1]">
                    {product.price ? `$${product.price}` : 'Contact for Price'}
                </span>
                <Link
                    href={getProductUrl(product)}
                    className="bg-gray-900 text-white px-6 py-3 rounded-xl font-semibold hover:bg-[#6366F1] transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                    View Details
                </Link>
            </div>
        </div>
    </div>
);

export default ProductComponent;