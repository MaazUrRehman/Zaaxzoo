import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, Head, usePage } from '@inertiajs/react';
import React, { useState, useEffect } from 'react';
import { getProductUrl } from '@/Helpers/productUrl';
import Footer from '@/Components/Footer';

const SortedProducts = ({ category, products = [], categories = [], allproducts = [] }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filteredProducts, setFilteredProducts] = useState(products);

    // Filter products based on search term
    useEffect(() => {
        if (!searchTerm.trim()) {
            setFilteredProducts(products);
        } else {
            const filtered = products.filter(product =>
                product.product_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.brand_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                product.model_number?.toLowerCase().includes(searchTerm.toLowerCase())
            );
            setFilteredProducts(filtered);
        }
    }, [searchTerm, products]);

    const getImageUrl = (imagePath) => {
        if (!imagePath) return 'https://via.placeholder.com/400x400/f8fafc/64748b?text=No+Image';
        if (imagePath.startsWith('http')) return imagePath;
        if (imagePath.startsWith('assets/')) return `/${imagePath}`;
        if (!imagePath.includes('/')) return `/assets/products/${imagePath}`;
        if (imagePath.includes('\\')) return `/${imagePath.replace(/\\/g, '/')}`;
        return `/${imagePath}`;
    };

    return (
        <>
            <Head title={`${category?.title || 'Category'} Products`} />
            <AuthenticatedLayout>
                <section className="bg-gradient-to-br from-white to-gray-50 py-8 md:py-16 min-h-screen">
                    <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
                        {/* Breadcrumb */}
                        <nav className="mb-6 md:mb-8">
                            <div className="flex items-center space-x-2 text-sm text-gray-600">
                                <Link href="/" className="hover:text-[#6366F1] transition-colors">
                                    Home
                                </Link>
                                <span className="text-gray-400">/</span>
                                <Link href="/products-page" className="hover:text-[#6366F1] transition-colors">
                                    Products
                                </Link>
                                <span className="text-gray-400">/</span>
                                <span className="text-[#6366F1] font-semibold">
                                    {category?.title || 'Category'}
                                </span>
                            </div>
                        </nav>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
                            {/* Left Sidebar - Categories */}
                            <aside className="lg:col-span-3">
                                <div className="bg-white rounded-xl md:rounded-2xl shadow-lg md:shadow-xl border border-gray-100 p-4 md:p-6 sticky top-6">
                                    {/* Categories */}
                                    <div className="mb-6 md:mb-8">
                                        <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6 pb-2 md:pb-3 border-b-2 border-[#6366F1]">
                                            Categories
                                        </h3>
                                        <ul className="space-y-2 md:space-y-3">
                                            <li
                                                className={`flex justify-between items-center cursor-pointer transition-all p-3 md:p-4 rounded-lg md:rounded-xl ${'bg-gray-50 hover:bg-gray-100 hover:shadow-sm md:hover:shadow-md'}`}
                                            >
                                                <Link
                                                    href="/products-page"
                                                    className="font-semibold text-sm md:text-base text-gray-700 hover:text-[#6366F1] w-full flex justify-between items-center"
                                                >
                                                    All Categories
                                                    <span className="text-xs md:text-sm px-2 py-1 rounded-full bg-gray-200 text-gray-700">
                                                        {allproducts?.length || 0}
                                                    </span>
                                                </Link>
                                            </li>
                                            {categories?.map((categoryItem) => {  // Changed variable name
                                                // Count products where brand_name matches category.title
                                                const productCount = allproducts.filter(p =>
                                                    p.brand_name === categoryItem.title
                                                ).length;

                                                // Check if this category is the current active one
                                                const isCurrentCategory = category?.id === categoryItem.id;  // Fixed this line

                                                return (
                                                    <li
                                                        key={categoryItem.id}
                                                        className={`flex justify-between items-center cursor-pointer transition-all p-3 md:p-4 rounded-lg md:rounded-xl ${isCurrentCategory
                                                            ? 'bg-[#6366F1] text-white shadow-md md:shadow-lg transform scale-105'
                                                            : 'bg-gray-50 hover:bg-gray-100 hover:shadow-sm md:hover:shadow-md'
                                                            }`}
                                                    >
                                                        <Link
                                                            href={`/products/category/${categoryItem.id}`}
                                                            className="font-semibold text-sm md:text-base w-full flex justify-between items-center"
                                                        >
                                                            {categoryItem.title || categoryItem.name}
                                                            <span className={`text-xs md:text-sm px-2 py-1 rounded-full ${isCurrentCategory ? 'bg-white text-[#6366F1]' : 'bg-gray-200 text-gray-700'
                                                                }`}>
                                                                {productCount}
                                                            </span>
                                                        </Link>
                                                    </li>
                                                );
                                            })}
                                        </ul>
                                    </div>
                                </div>
                            </aside>

                            {/* Main Content */}
                            <div className="lg:col-span-9">
                                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-8">
                                    {/* Header */}
                                    <div className="mb-6 md:mb-8">
                                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                                            <div>
                                                <h1 className="text-2xl md:text-4xl font-bold text-gray-900 mb-2">
                                                    {category?.title || 'Category'} Products
                                                </h1>
                                                <p className="text-gray-600">
                                                    Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
                                                </p>
                                            </div>

                                        </div>


                                    </div>

                                    {/* Products Grid */}
                                    {filteredProducts.length > 0 ? (
                                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {filteredProducts.map((product) => (
                                                <Link
                                                    key={product.id}
                                                    href={getProductUrl(product)}
                                                    className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                                                >
                                                    <div className="aspect-square bg-gray-100 overflow-hidden">
                                                        <img
                                                            src={getImageUrl(product.images?.[0])}
                                                            alt={product.product_name}
                                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                            onError={(e) => {
                                                                e.target.src = 'https://via.placeholder.com/400x400/f8fafc/64748b?text=Product';
                                                            }}
                                                        />
                                                    </div>
                                                    <div className="p-5">
                                                        <div className="flex items-center justify-between mb-3">
                                                            <span className="bg-blue-50 text-[#6366F1] text-xs px-3 py-1 rounded-full font-semibold">
                                                                {product.brand_name}
                                                            </span>
                                                            {product.certification && (
                                                                <span className="bg-green-50 text-green-700 text-xs px-2 py-1 rounded-full">
                                                                    {product.certification}
                                                                </span>
                                                            )}
                                                        </div>
                                                        <h3 className="font-bold text-gray-900 group-hover:text-[#6366F1] line-clamp-2 mb-2 text-base">
                                                            {product.product_name}
                                                        </h3>
                                                        <div className="text-lg font-bold text-[#6366F1] mb-3">
                                                            {product.price ? `$${product.price}` : 'Contact for Price'}
                                                        </div>
                                                        <div className="flex items-center text-sm text-gray-600">
                                                            <svg className="w-4 h-4 mr-2 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                                            </svg>
                                                            In Stock • 5-7 Day Delivery
                                                        </div>
                                                    </div>
                                                </Link>
                                            ))}
                                        </div>
                                    ) : (
                                        <div className="text-center py-12">
                                            <svg className="w-16 h-16 mx-auto text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                            </svg>
                                            <h3 className="text-lg font-semibold text-gray-900 mb-2">No products found</h3>
                                            <p className="text-gray-600 mb-6">
                                                {searchTerm
                                                    ? `No products matching "${searchTerm}" in ${category?.title || 'this category'}`
                                                    : `No products available in ${category?.title || 'this category'}`
                                                }
                                            </p>
                                            <Link
                                                href="/products-page"
                                                className="inline-flex items-center px-4 py-2 bg-[#6366F1] text-white rounded-lg hover:bg-blue-600 transition-colors"
                                            >
                                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                                </svg>
                                                Back to All Products
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </AuthenticatedLayout>
            <Footer />
        </>
    );
};

export default SortedProducts;