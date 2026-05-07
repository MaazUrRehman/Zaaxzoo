import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, usePage, Head } from '@inertiajs/react';
import React, { useState, useEffect, useRef } from 'react';
import Footer from '@/Components/Footer';


const ProductDetails = ({ product, categories = [], allproducts = [] }) => {
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [isZoomed, setIsZoomed] = useState(false);
    const carouselRef = useRef(null);

    // Get recommended products from same category
    const recommendedProducts = allproducts.filter(p =>
        p.id !== product.id &&
        p.category_id === product.title
    ).slice(0, 25); // Limit to 8 recommended products

    const getImageUrl = (imagePath) => {
        // Local SVG placeholder (no external dependency)
        const localPlaceholder = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400' viewBox='0 0 400 400'%3E%3Crect width='400' height='400' fill='%23f3f4f6'/%3E%3Ccircle cx='200' cy='200' r='80' fill='%23e5e7eb'/%3E%3Ctext x='200' y='220' font-family='Arial' font-size='14' fill='%239ca3af' text-anchor='middle'%3ENo Image%3C/text%3E%3C/svg%3E";

        if (!imagePath) return localPlaceholder;

        if (imagePath.startsWith('http')) return imagePath;
        if (imagePath.startsWith('assets/')) return `/${imagePath}`;
        if (!imagePath.includes('/')) return `/assets/products/${imagePath}`;
        if (imagePath.includes('\\')) return `/${imagePath.replace(/\\/g, '/')}`;

        return `/${imagePath}`;
    };

    const productImages = () => {
        if (!product.images) return [];

        if (Array.isArray(product.images)) {
            return product.images.map(img => getImageUrl(img));
        }

        // Handle case where images might be a string
        return [getImageUrl(product.images)];
    };

    const images = productImages();
    const hasMultipleImages = images.length > 1;

    const nextImage = () => {
        setSelectedImageIndex((prev) => (prev + 1) % images.length);
    };

    const prevImage = () => {
        setSelectedImageIndex((prev) => (prev - 1 + images.length) % images.length);
    };

    const goToImage = (index) => {
        setSelectedImageIndex(index);
    };

    // Carousel functions for recommended products
    const scrollCarousel = (direction) => {
        if (carouselRef.current) {
            const scrollAmount = 200; // Adjusted for smaller cards (40-52 width + 4-6 gap)
            carouselRef.current.scrollBy({
                left: direction * scrollAmount,
                behavior: 'smooth'
            });
        }
    };

    // Add the same helper function at the top of your component
    const getProductUrl = (product) => {
        if (!product) return '#';

        // Get manufacturer name (brand_name)
        let manufacturer = product.brand_name?.toLowerCase().replace(/\s+/g, '-') || 'unknown';

        // Get part number (pn) - don't modify the PN, keep it as is
        let pn = product.pn || 'unknown';

        // Get description (product_name) - make URL friendly
        let description = product.product_name?.toLowerCase()
            .replace(/[^\w\s-]/g, '') // Remove special characters
            .replace(/\s+/g, '-') // Replace spaces with hyphens
            .replace(/--+/g, '-') // Replace multiple hyphens with single
            .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens

        // Encode the PN if it has special characters
        pn = encodeURIComponent(pn);

        console.log('Generated URL:', `/${manufacturer}/${pn}/${description}`);

        return `/${manufacturer}/${pn}/${description}`;
    };

    return (
        <>

            <Head>
                <title>
                    {`Zaaxzoo | ${product.brand_name || ''} ${product.pn || ''} | ${product.description || ''} `}
                </title>

                <meta
                    name="description"
                    content={
                        `${product.brand_name || ''} ${product.pn || ''} - ${product.description?.slice(0, 160) ||
                        product.product_name ||
                        ''
                        }`
                    }
                />

                <meta
                    name="keywords"
                    content={`${product.brand_name}, ${product.product_name}, ${product.pn}`}
                />
            </Head>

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
                                <span className="text-[#6366F1] font-semibold truncate max-w-xs">{product.product_name}</span>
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
                                            {categories?.map((category) => {
                                                // Count products where brand_name matches category.title
                                                const productCount = allproducts.filter(p =>
                                                    p.brand_name === category.title
                                                ).length;

                                                // Check if current product belongs to this category
                                                const isCurrentCategory = product.brand_name === category.title;

                                                return (
                                                    <li
                                                        key={category.id}
                                                        className={`flex justify-between items-center cursor-pointer transition-all p-3 md:p-4 rounded-lg md:rounded-xl ${isCurrentCategory
                                                            ? 'bg-[#6366F1] text-white shadow-md md:shadow-lg transform scale-105'
                                                            : 'bg-gray-50 hover:bg-gray-100 hover:shadow-sm md:hover:shadow-md'
                                                            }`}
                                                    >
                                                        <Link
                                                            href={`/products/category/${category.id}`}
                                                            className="font-semibold text-sm md:text-base w-full flex justify-between items-center"
                                                        >
                                                            {category.title || category.name}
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

                            {/* Main Content - Product Images and Details */}
                            <div className="lg:col-span-9">
                                <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 md:p-8">
                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
                                        {/* Product Images */}
                                        <div className="space-y-6">
                                            {/* Main Image */}
                                            <div
                                                className={`bg-gray-50 rounded-2xl shadow-lg border border-gray-200 overflow-hidden ${isZoomed ? 'cursor-zoom-out' : 'cursor-zoom-in'
                                                    }`}
                                                onClick={() => setIsZoomed(!isZoomed)}
                                            >
                                                <div className="relative aspect-square">
                                                    <img
                                                        src={images[selectedImageIndex]}
                                                        alt={product.product_name}
                                                        className={`w-full h-full object-contain transition-all duration-300 ${isZoomed ? 'scale-150' : 'scale-100'
                                                            }`}
                                                        onError={(e) => {
                                                            e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'%3E%3Crect width='600' height='600' fill='%23f3f4f6'/%3E%3Ctext x='300' y='300' font-family='Arial' font-size='20' fill='%239ca3af' text-anchor='middle' dy='.3em'%3ENo Image%3C/text%3E%3C/svg%3E";
                                                            e.target.onerror = null;
                                                        }}
                                                    />

                                                    {/* Carousel Controls */}
                                                    {hasMultipleImages && (
                                                        <>
                                                            <button
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    prevImage();
                                                                }}
                                                                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-all hover:scale-110"
                                                            >
                                                                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                                                </svg>
                                                            </button>
                                                            <button
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    nextImage();
                                                                }}
                                                                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 rounded-full w-10 h-10 md:w-12 md:h-12 flex items-center justify-center shadow-lg transition-all hover:scale-110"
                                                            >
                                                                <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                                </svg>
                                                            </button>
                                                        </>
                                                    )}

                                                    {/* Image Counter */}
                                                    {hasMultipleImages && (
                                                        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-3 py-1 rounded-full text-xs md:text-sm">
                                                            {selectedImageIndex + 1} / {images.length}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Thumbnail Gallery */}
                                            {hasMultipleImages && (
                                                <div className="flex space-x-3 md:space-x-4 overflow-x-auto pb-2">
                                                    {images.map((image, index) => (
                                                        <button
                                                            key={index}
                                                            onClick={() => goToImage(index)}
                                                            className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg md:rounded-xl border-2 overflow-hidden transition-all ${selectedImageIndex === index
                                                                ? 'border-[#6366F1] shadow-xl scale-105'
                                                                : 'border-gray-200 hover:border-gray-300'
                                                                }`}
                                                        >
                                                            <img
                                                                src={image}
                                                                alt={`${product.product_name} ${index + 1}`}
                                                                className="w-full h-full object-cover"
                                                                onError={(e) => {
                                                                    e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'%3E%3Crect width='600' height='600' fill='%23f3f4f6'/%3E%3Ctext x='300' y='300' font-family='Arial' font-size='20' fill='%239ca3af' text-anchor='middle' dy='.3em'%3ENo Image%3C/text%3E%3C/svg%3E";
                                                                    e.target.onerror = null;
                                                                }}
                                                            />
                                                        </button>
                                                    ))}
                                                </div>
                                            )}

                                            {product.description && (
                                                <div className="bg-gray-50 rounded-xl p-4 md:p-6 border border-gray-200">
                                                    <h4 className="font-bold text-gray-900 mb-2 flex items-center text-sm md:text-base">
                                                        <svg className="w-4 h-4 md:w-5 md:h-5 text-[#6366F1] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                                                        </svg>
                                                        Product Description
                                                    </h4>
                                                    <p className="text-gray-700 text-sm md:text-base">{product.description}</p>
                                                </div>
                                            )}

                                            <div className="bg-gray-50 rounded-xl p-4 md:p-6 border border-gray-200">
                                                <h4 className="font-bold text-gray-900 mb-2 flex items-center text-sm md:text-base">
                                                    <svg className="w-4 h-4 md:w-5 md:h-5 text-[#6366F1] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                                                    </svg>
                                                    Payment Terms
                                                </h4>
                                                <p className="text-gray-700 text-sm md:text-base">PayPal, Credit Card, ACH, Wire Transfer</p>
                                            </div>

                                            <div className="bg-gray-50 rounded-xl  p-4 md:p-6 border border-gray-200">
                                                <h4 className="font-bold text-gray-900 mb-2 flex items-center text-sm md:text-base">
                                                    <svg className="w-4 h-4 md:w-5 md:h-5 text-[#6366F1] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    Delivery Time
                                                </h4>
                                                <p className="text-gray-700 text-sm md:text-base">5 - 7 Days</p>
                                            </div>
                                        </div>

                                        {/* Product Details */}
                                        <div className="space-y-6 md:space-y-8">
                                            {/* Header */}
                                            <div>
                                                <div className="flex flex-wrap items-center gap-2 md:gap-4 mb-4">
                                                    <span className="bg-[#6366F1] text-white text-xs md:text-sm px-3 md:px-4 py-1 md:py-2 rounded-full font-bold">
                                                        {product.brand_name}
                                                    </span>
                                                    {product.certification && (
                                                        <span className="bg-green-100 text-green-800 text-xs md:text-sm px-3 md:px-4 py-1 md:py-2 rounded-full font-semibold">
                                                            {product.certification}
                                                        </span>
                                                    )}
                                                </div>
                                                <h1 className="text-2xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
                                                    {product.product_name}
                                                </h1>
                                                <div className="text-2xl md:text-3xl font-bold text-[#6366F1] mb-2">
                                                    {Number(product.price) > 0
                                                        ? `$${product.price}`
                                                        : 'Request for Price'}
                                                </div>
                                                {product.pn && (
                                                    <p className="text-gray-600 text-base md:text-lg">
                                                        MPN: <span className="font-semibold">{product.pn}</span>
                                                    </p>
                                                )}
                                            </div>

                                            {/* Key Specifications */}
                                            <div className="bg-gradient-to-r from-[#6366F1] to-blue-500 rounded-xl md:rounded-2xl p-4 md:p-6 text-white">
                                                <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4">Key Specifications</h3>
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                                                    {product.place_of_origin && (
                                                        <div>
                                                            <span className="font-semibold text-sm md:text-base">Manufacturer:</span>
                                                            <p className="text-white/90 text-sm md:text-base">{product.place_of_origin}</p>
                                                        </div>
                                                    )}
                                                    {product.model_number && (
                                                        <div>
                                                            <span className="font-semibold text-sm md:text-base">Model Number:</span>
                                                            <p className="text-white/90 text-sm md:text-base">{product.model_number}</p>
                                                        </div>
                                                    )}
                                                    {product.minimum_order_quantity && (
                                                        <div>
                                                            <span className="font-semibold text-sm md:text-base">MOQ:</span>
                                                            <p className="text-white/90 text-sm md:text-base">{product.minimum_order_quantity}</p>
                                                        </div>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Additional Details */}
                                            <div className="space-y-4 md:space-y-6">

                                                <div className="bg-gray-50 rounded-xl p-4 md:p-6 border border-gray-200">
                                                    <h4 className="font-bold text-gray-900 mb-2 flex items-center text-sm md:text-base">
                                                        <svg className="w-4 h-4 md:w-5 md:h-5 text-[#6366F1] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                                                        </svg>
                                                        Warranty
                                                    </h4>
                                                    <p className="text-gray-700 text-sm md:text-base">
                                                        We offer a standard 30-day warranty on the majority of products, providing dependable coverage and support. Terms may vary some units qualify for extended or shorter periods and any adjustments are confirmed in advance based on customer requirements and product condition.
                                                    </p>
                                                </div>


                                            </div>
                                        </div>
                                    </div>
                                    {/* Action Buttons */}
                                    <div className="flex flex-col sm:flex-row gap-3 md:gap-4 pt-4 md:pt-6">
                                        <Link
                                            className="flex-1 bg-[#6366F1] text-white px-6 md:px-8 py-3 md:py-4 rounded-lg md:rounded-xl font-bold text-base md:text-lg hover:bg-blue-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl flex items-center justify-center"
                                            href={route('requestQuoteForProduct', product.id)}
                                        >
                                            <svg className="w-5 h-5 md:w-6 md:h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                            </svg>
                                            Request Quote
                                        </Link>
                                        <Link
                                            href="/products-page"
                                            className="flex-1 bg-gray-900 text-white px-6 md:px-8 py-3 md:py-4 rounded-lg md:rounded-xl font-bold text-base md:text-lg hover:bg-gray-800 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl text-center"
                                        >
                                            Back to Products
                                        </Link>
                                    </div>
                                </div>
                                {/* Recommended Products Section - Below Images */}
                                {recommendedProducts.length > 0 && (
                                    <div className="mt-8 md:mt-12">
                                        <div className="flex items-center justify-between mb-4 md:mb-6">
                                            <div>
                                                <h2 className="text-xl md:text-2xl font-bold text-gray-900">Recommended Products</h2>
                                                <p className="text-gray-600 text-sm md:text-base mt-2">Similar products you might like</p>
                                            </div>
                                            {recommendedProducts.length > 4 && (
                                                <div className="flex space-x-2 md:space-x-3">
                                                    <button
                                                        onClick={() => scrollCarousel(-1)}
                                                        className="bg-white border border-gray-300 rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"
                                                        aria-label="Previous products"
                                                    >
                                                        <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                                                        </svg>
                                                    </button>
                                                    <button
                                                        onClick={() => scrollCarousel(1)}
                                                        className="bg-white border border-gray-300 rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center hover:bg-gray-50 transition-colors"
                                                        aria-label="Next products"
                                                    >
                                                        <svg className="w-4 h-4 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            )}
                                        </div>

                                        <div className="relative">
                                            <div
                                                ref={carouselRef}
                                                className="flex overflow-x-auto scrollbar-hide space-x-4 md:space-x-6 pb-4"
                                                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                                            >
                                                {recommendedProducts.map((recProduct) => (
                                                    <div
                                                        key={recProduct.id}
                                                        className="flex-shrink-0 w-40 md:w-48 lg:w-52"
                                                    >
                                                        <Link
                                                            href={getProductUrl(recProduct)}
                                                            className="group block bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                                                        >
                                                            <div className="aspect-square bg-gray-100 overflow-hidden">
                                                                <img
                                                                    src={getImageUrl(recProduct.images?.[0])}
                                                                    alt={recProduct.product_name}
                                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                                    onError={(e) => {
                                                                        e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'%3E%3Crect width='600' height='600' fill='%23f3f4f6'/%3E%3Ctext x='300' y='300' font-family='Arial' font-size='20' fill='%239ca3af' text-anchor='middle' dy='.3em'%3ENo Image%3C/text%3E%3C/svg%3E";
                                                                        e.target.onerror = null;
                                                                    }}
                                                                />
                                                            </div>
                                                            <div className="p-4 md:p-6">
                                                                <div className="flex items-center justify-between mb-2">
                                                                    <span className="bg-blue-50 text-[#6366F1] text-xs px-2 py-1 rounded-full font-semibold">
                                                                        {recProduct.brand_name}
                                                                    </span>
                                                                    {recProduct.certification && (
                                                                        <span className="bg-green-50 text-green-700 text-xs px-2 py-1 rounded-full">
                                                                            {recProduct.certification}
                                                                        </span>
                                                                    )}
                                                                </div>
                                                                <h3 className="font-bold text-gray-900 group-hover:text-[#6366F1] line-clamp-2 mb-2 text-sm md:text-base">
                                                                    {recProduct.product_name}
                                                                </h3>
                                                                <div className="text-lg md:text-xl font-bold text-[#6366F1] mb-3">
                                                                    {Number(product.price) > 0
                                                                        ? `$${product.price}`
                                                                        : 'Request for Price'}
                                                                </div>
                                                            </div>
                                                        </Link>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                )}

                            </div>
                        </div>
                    </div>
                </section>
            </AuthenticatedLayout>
            <Footer />
        </>
    );
};

export default ProductDetails;