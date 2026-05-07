import { Link } from '@inertiajs/react';
import React, { useState, useEffect, useMemo } from 'react';


const ProductSectionLight = ({ products, categories, initialSearchQuery = '' }) => {
    // Initialize searchQuery with value from URL if present
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [filteredProducts, setFilteredProducts] = useState(products || []);
    const [activeSort, setActiveSort] = useState('newest');
    const [currentPage, setCurrentPage] = useState(1);
    const [productsPerPage] = useState(9);
    const [searchQuery, setSearchQuery] = useState(initialSearchQuery); // Set from props
    const [searchHistory, setSearchHistory] = useState([]);
    const [showSearchSuggestions, setShowSearchSuggestions] = useState(false);
    const [isSearchFocused, setIsSearchFocused] = useState(false);

    // Initialize search history from localStorage
    useEffect(() => {
        const savedHistory = localStorage.getItem('productSearchHistory');
        if (savedHistory) {
            setSearchHistory(JSON.parse(savedHistory));
        }
    }, []);

    // Save search history to localStorage
    useEffect(() => {
        if (searchHistory.length > 0) {
            localStorage.setItem('productSearchHistory', JSON.stringify(searchHistory));
        }
    }, [searchHistory]);

    // Set initial search query from URL when component loads
    useEffect(() => {
        if (initialSearchQuery) {
            setSearchQuery(initialSearchQuery);
            // Add to search history if it came from URL
            if (!searchHistory.includes(initialSearchQuery)) {
                const newHistory = [initialSearchQuery, ...searchHistory].slice(0, 5);
                setSearchHistory(newHistory);
            }
        }
    }, [initialSearchQuery]);

    // Memoized search logic for better performance
    const searchProducts = useMemo(() => {
        return (query, productList) => {
            if (!query.trim()) return productList;

            const searchTerms = query.toLowerCase().split(' ').filter(term => term.length > 0);

            return productList.filter(product => {
                const productName = product.product_name?.toLowerCase() || '';
                const brandName = product.brand_name?.toLowerCase() || '';

                // Check if all search terms are found in product name or brand name
                return searchTerms.every(term => {
                    // Multiple search strategies
                    return (
                        productName.includes(term) || // Contains term in product name
                        brandName.includes(term) || // Contains term in brand name
                        productName.startsWith(term) || // Starts with term
                        brandName.startsWith(term) || // Brand starts with term
                        productName.split(' ').some(word => word.startsWith(term)) || // Word starts with term
                        brandName.split(' ').some(word => word.startsWith(term)) // Brand word starts with term
                    );
                });
            });
        };
    }, []);

    // Main useEffect for filtering and sorting
    useEffect(() => {
        let result = products || [];

        // Apply category filter
        if (selectedCategory && selectedCategory !== 'all') {
            result = result.filter(product => {
                const productBrand = product.brand_name?.toString().toLowerCase().trim();
                const categoryTitle = selectedCategory.toLowerCase().trim();
                return productBrand === categoryTitle;
            });
        }

        // Apply search filter
        if (searchQuery.trim()) {
            result = searchProducts(searchQuery, result);
        }

        // Apply sorting
        result = [...result].sort((a, b) => {
            switch (activeSort) {
                case 'price-low':
                    return (a.price || 0) - (b.price || 0);
                case 'price-high':
                    return (b.price || 0) - (a.price || 0);
                case 'name':
                    return (a.product_name || '').localeCompare(b.product_name || '');
                default: // 'newest'
                    return new Date(b.created_at || 0) - new Date(a.created_at || 0);
            }
        });

        setFilteredProducts(result);
        setCurrentPage(1); // Reset to first page when filters change
    }, [selectedCategory, searchQuery, activeSort, products, searchProducts]);

    // Get search suggestions based on current query
    const getSearchSuggestions = useMemo(() => {
        const allProductNames = (products || [])
            .map(p => p.product_name)
            .filter(name => name && typeof name === 'string');

        const allBrandNames = (products || [])
            .map(p => p.brand_name)
            .filter(brand => brand && typeof brand === 'string');

        return (query) => {
            if (!query.trim() || query.length < 2) return [];

            const queryLower = query.toLowerCase();
            const suggestions = new Set();

            // Check product names
            allProductNames.forEach(name => {
                const nameLower = name.toLowerCase();

                // Add suggestion if product name starts with query
                if (nameLower.startsWith(queryLower)) {
                    suggestions.add(name);
                }

                // Add suggestion if any word in product name starts with query
                nameLower.split(' ').forEach(word => {
                    if (word.startsWith(queryLower)) {
                        suggestions.add(name);
                    }
                });
            });

            // Check brand names
            allBrandNames.forEach(brand => {
                const brandLower = brand.toLowerCase();

                // Add suggestion if brand name starts with query
                if (brandLower.startsWith(queryLower)) {
                    suggestions.add(brand);
                }

                // Add suggestion if any word in brand name starts with query
                brandLower.split(' ').forEach(word => {
                    if (word.startsWith(queryLower)) {
                        suggestions.add(brand);
                    }
                });
            });

            // Add popular searches from history that match
            searchHistory.forEach(historyItem => {
                if (historyItem.toLowerCase().includes(queryLower)) {
                    suggestions.add(historyItem);
                }
            });

            return Array.from(suggestions).slice(0, 8); // Limit to 8 suggestions
        };
    }, [products, searchHistory]);

    const handleSearch = (e) => {
        const query = e.target.value;
        setSearchQuery(query);

        // Add to search history if query is valid
        if (query.trim() && query.length >= 2 && !searchHistory.includes(query)) {
            const newHistory = [query, ...searchHistory].slice(0, 5); // Keep only last 5 searches
            setSearchHistory(newHistory);
        }
    };

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        setShowSearchSuggestions(false);
        setIsSearchFocused(false);

        // Add current query to history if not already there
        if (searchQuery.trim() && !searchHistory.includes(searchQuery)) {
            const newHistory = [searchQuery, ...searchHistory].slice(0, 5);
            setSearchHistory(newHistory);
        }
    };

    const handleSuggestionClick = (suggestion) => {
        setSearchQuery(suggestion);
        setShowSearchSuggestions(false);

        // Add to history if not already there
        if (!searchHistory.includes(suggestion)) {
            const newHistory = [suggestion, ...searchHistory].slice(0, 5);
            setSearchHistory(newHistory);
        }
    };

    const clearSearch = () => {
        setSearchQuery('');
        setShowSearchSuggestions(false);
        setIsSearchFocused(false);
    };

    const clearSearchHistory = () => {
        setSearchHistory([]);
        localStorage.removeItem('productSearchHistory');
    };

    // Get current products for pagination
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    // Pagination functions
    const paginate = (pageNumber) => setCurrentPage(pageNumber);
    const nextPage = () => currentPage < totalPages && setCurrentPage(currentPage + 1);
    const prevPage = () => currentPage > 1 && setCurrentPage(currentPage - 1);

    const handleCategoryClick = (categoryTitle) => {
        if (categoryTitle === 'all' || !categoryTitle) {
            setSelectedCategory(null);
        } else {
            setSelectedCategory(categoryTitle);
        }
        clearSearch(); // Clear search when changing category
    };

    // FIXED: Get product count by category considering current search
    const getProductCountByCategory = (categoryTitle) => {
        if (categoryTitle === 'all') {
            // Show total filtered products when searching
            if (searchQuery) {
                return filteredProducts.length;
            }
            return products?.length || 0;
        }

        // When searching, count from filtered products
        if (searchQuery) {
            return filteredProducts.filter(product =>
                product.brand_name?.toString().toLowerCase().trim() === categoryTitle.toLowerCase().trim()
            ).length;
        }

        // Normal case: count from all products
        return (products || []).filter(product =>
            product.brand_name?.toString().toLowerCase().trim() === categoryTitle.toLowerCase().trim()
        ).length;
    };

    // FIXED: Get total products for "All Categories" badge
    const getTotalProductsCount = () => {
        if (searchQuery) {
            return filteredProducts.length;
        }
        return products?.length || 0;
    };

    const getImageUrl = (imagePath) => {

        if (!imagePath || typeof imagePath !== "string") {
            return 'https://via.placeholder.com/300x200/f8fafc/64748b?text=No+Image';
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
        return getImageUrl(product.images ?? "");
    };

    const sortProducts = (sortType) => {
        setActiveSort(sortType);
    };

    // Generate page numbers for pagination
    const getPageNumbers = () => {
        const pageNumbers = [];
        const maxPagesToShow = 5;

        if (totalPages <= maxPagesToShow) {
            for (let i = 1; i <= totalPages; i++) {
                pageNumbers.push(i);
            }
        } else {
            let startPage = Math.max(1, currentPage - 2);
            let endPage = Math.min(totalPages, currentPage + 2);

            if (currentPage <= 3) {
                endPage = maxPagesToShow;
            } else if (currentPage >= totalPages - 2) {
                startPage = totalPages - maxPagesToShow + 1;
            }

            for (let i = startPage; i <= endPage; i++) {
                pageNumbers.push(i);
            }
        }

        return pageNumbers;
    };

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
    // Get current search suggestions
    const searchSuggestions = getSearchSuggestions(searchQuery);

    // Display message if came from search
    const showSearchHeader = initialSearchQuery && !selectedCategory;

    return (
        <section className="bg-gradient-to-br from-white to-gray-50 py-8 md:py-16">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="text-center mb-8 md:mb-12">
                    {showSearchHeader ? (
                        <>
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
                                Search Results for "<span className="text-[#6366F1]">{initialSearchQuery}</span>"
                            </h1>
                            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
                                Found {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} matching your search
                            </p>
                        </>
                    ) : (
                        <>
                            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-3 md:mb-4">
                                Our <span className="text-[#6366F1]">Products</span>
                            </h1>
                            <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto px-4">
                                Discover our premium collection of high-quality products designed to meet your needs
                            </p>
                        </>
                    )}
                </div>



                <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 md:gap-8">
                    {/* Sidebar - White Theme */}
                    <aside className="lg:col-span-1">
                        <div className="bg-white rounded-xl md:rounded-2xl shadow-lg md:shadow-xl border border-gray-100 p-4 md:p-6 sticky top-6">
                            {/* Categories */}
                            <div className="mb-6 md:mb-8">
                                <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 md:mb-6 pb-2 md:pb-3 border-b-2 border-[#6366F1]">
                                    Categories
                                </h3>
                                <ul className="space-y-2 md:space-y-3">
                                    <li
                                        className={`flex justify-between items-center cursor-pointer transition-all p-3 md:p-4 rounded-lg md:rounded-xl ${!selectedCategory
                                            ? 'bg-[#6366F1] text-white shadow-md md:shadow-lg transform scale-105'
                                            : 'bg-gray-50 hover:bg-gray-100 hover:shadow-sm md:hover:shadow-md'
                                            }`}
                                        onClick={() => handleCategoryClick('all')}
                                    >
                                        <span className="font-semibold text-sm md:text-base">All Categories</span>
                                        <span className={`text-xs md:text-sm px-2 py-1 rounded-full ${!selectedCategory ? 'bg-white text-[#6366F1]' : 'bg-gray-200 text-gray-700'
                                            }`}>
                                            {getTotalProductsCount()}
                                        </span>
                                    </li>
                                    {categories?.map((category) => {
                                        const productCount = getProductCountByCategory(category.title);
                                        return (
                                            <li
                                                key={category.id}
                                                className={`flex justify-between items-center cursor-pointer transition-all p-3 md:p-4 rounded-lg md:rounded-xl ${selectedCategory === category.title
                                                    ? 'bg-[#6366F1] text-white shadow-md md:shadow-lg transform scale-105'
                                                    : 'bg-gray-50 hover:bg-gray-100 hover:shadow-sm md:hover:shadow-md'
                                                    }`}
                                                onClick={() => handleCategoryClick(category.title)}
                                            >
                                                <span className="font-semibold text-sm md:text-base">{category.title}</span>
                                                <span className={`text-xs md:text-sm px-2 py-1 rounded-full ${selectedCategory === category.title ? 'bg-white text-[#6366F1]' : 'bg-gray-200 text-gray-700'
                                                    }`}>
                                                    {productCount}
                                                </span>
                                            </li>
                                        );
                                    })}
                                </ul>
                            </div>

                            {/* Sort Options */}
                            <div className="mb-6 md:mb-8">
                                <h4 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Sort By</h4>
                                <div className="space-y-1 md:space-y-2">
                                    {[
                                        { id: 'newest', label: 'Newest First' },
                                        { id: 'price-low', label: 'Price: Low to High' },
                                        { id: 'price-high', label: 'Price: High to Low' },
                                        { id: 'name', label: 'Name A-Z' }
                                    ].map((sort) => (
                                        <button
                                            key={sort.id}
                                            onClick={() => sortProducts(sort.id)}
                                            className={`w-full text-left px-3 md:px-4 py-2 md:py-3 rounded-lg transition-all text-sm md:text-base ${activeSort === sort.id
                                                ? 'bg-[#6366F1] text-white shadow-sm md:shadow-md'
                                                : 'bg-gray-50 hover:bg-gray-100 text-gray-700'
                                                }`}
                                        >
                                            {sort.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Search Help */}
                            <div className="p-3 md:p-4 bg-blue-50 rounded-lg md:rounded-xl border border-blue-100">
                                <h4 className="text-sm md:text-base font-semibold text-blue-800 mb-2 flex items-center">
                                    <svg className="h-4 w-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                    </svg>
                                    Search Help
                                </h4>
                                <p className="text-xs md:text-sm text-blue-600">
                                    Type in the search bar above to find products by name, brand, or category. The search works in real-time and shows suggestions as you type.
                                </p>
                            </div>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div className="lg:col-span-3">
                        {/* Results Header */}
                        <div className="bg-white rounded-xl md:rounded-2xl shadow-lg p-4 md:p-6 mb-6 md:mb-8 border border-gray-100">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                                <div className="mb-3 sm:mb-0">
                                    <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900">
                                        {selectedCategory ? `${selectedCategory}` : 'All Products'}
                                        {searchQuery && (
                                            <span className="text-gray-600 text-base sm:text-lg ml-2">
                                                matching "{searchQuery}"
                                            </span>
                                        )}
                                        <span className="text-[#6366F1] text-base sm:text-lg ml-2">
                                            ({filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'})
                                        </span>
                                    </h2>
                                    {(selectedCategory || searchQuery) && (
                                        <div className="flex flex-wrap gap-2 mt-2">
                                            {selectedCategory && (
                                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                    Category: {selectedCategory}
                                                </span>
                                            )}
                                            {searchQuery && (
                                                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                    Search: {searchQuery}
                                                </span>
                                            )}
                                        </div>
                                    )}
                                </div>
                                {(selectedCategory || searchQuery) && (
                                    <button
                                        onClick={() => {
                                            setSelectedCategory(null);
                                            clearSearch();
                                        }}
                                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 md:px-6 md:py-3 rounded-lg md:rounded-xl font-semibold transition-all hover:shadow-md text-sm md:text-base"
                                    >
                                        ← Clear Filters
                                    </button>
                                )}
                            </div>
                        </div>

                        {currentProducts.length > 0 ? (
                            <>
                                {/* FIXED: Consistent grid layout for all products */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {currentProducts.map((product) => (
                                        <div
                                            key={product.id}
                                            className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                                        >
                                            {/* Image Section */}
                                            <div className="relative aspect-square bg-gray-100 overflow-hidden">

                                                {/* Brand label on image (top-left) */}
                                                <span className="absolute top-3 left-3 bg-blue-50 text-[#6366F1] text-xs px-3 py-1 rounded-full font-semibold z-10">
                                                    {product.brand_name}
                                                </span>

                                                <img
                                                    src={getProductImage(product)}
                                                    alt={product.product_name}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                    onError={(e) => {
                                                        e.target.src =
                                                            'https://via.placeholder.com/400x400/f8fafc/64748b?text=No+Image';
                                                    }}
                                                />
                                            </div>

                                            {/* Content Section */}
                                            <div className="p-5">
                                                <h3 className="font-bold text-gray-900 group-hover:text-[#6366F1] line-clamp-2 mb-2 text-base">
                                                    {product.product_name}
                                                </h3>

                                                {/* Price + Button Row */}
                                                <div className="flex items-center justify-between mb-2">

                                                    <div className="text-lg font-bold text-[#6366F1]">
                                                        {Number(product.price) > 0
                                                            ? `$${product.price}`
                                                            : 'Request for Price'}
                                                    </div>

                                                </div>
                                                {/* Price + Button Row */}
                                                <div className="flex items-right align-bottom justify-end">

                                                    <Link
                                                        href={getProductUrl(product)}
                                                        className="bg-gray-900 text-white px-4 py-2 md:px-6 md:py-3 rounded-lg md:rounded-xl font-semibold hover:bg-[#6366F1] transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl text-sm md:text-base"
                                                    >
                                                        View Details
                                                    </Link>
                                                </div>
                                            </div>
                                        </div>

                                    ))}
                                </div>

                                {/* Pagination */}
                                {totalPages > 1 && (
                                    <div className="flex flex-wrap justify-center items-center mt-8 md:mt-12 space-x-1 md:space-x-2">
                                        {/* Previous Button */}
                                        <button
                                            onClick={prevPage}
                                            disabled={currentPage === 1}
                                            className={`px-3 py-2 md:px-4 md:py-3 rounded-lg md:rounded-xl font-semibold transition-all text-sm md:text-base ${currentPage === 1
                                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                : 'bg-white text-gray-700 hover:bg-gray-100 hover:shadow-md border border-gray-200'
                                                }`}
                                            aria-label="Previous page"
                                        >
                                            ‹
                                        </button>

                                        {/* Page Numbers */}
                                        {getPageNumbers().map((number) => (
                                            <button
                                                key={number}
                                                onClick={() => paginate(number)}
                                                className={`px-3 py-2 md:px-4 md:py-3 rounded-lg md:rounded-xl font-semibold transition-all text-sm md:text-base ${currentPage === number
                                                    ? 'bg-[#6366F1] text-white shadow-md md:shadow-lg transform scale-105'
                                                    : 'bg-white text-gray-700 hover:bg-gray-100 hover:shadow-md border border-gray-200'
                                                    }`}
                                                aria-label={`Page ${number}`}
                                                aria-current={currentPage === number ? 'page' : undefined}
                                            >
                                                {number}
                                            </button>
                                        ))}

                                        {/* Next Button */}
                                        <button
                                            onClick={nextPage}
                                            disabled={currentPage === totalPages}
                                            className={`px-3 py-2 md:px-4 md:py-3 rounded-lg md:rounded-xl font-semibold transition-all text-sm md:text-base ${currentPage === totalPages
                                                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                                : 'bg-white text-gray-700 hover:bg-gray-100 hover:shadow-md border border-gray-200'
                                                }`}
                                            aria-label="Next page"
                                        >
                                            ›
                                        </button>
                                    </div>
                                )}
                            </>
                        ) : (
                            <div className="text-center py-12 md:py-16 bg-white rounded-xl md:rounded-2xl shadow-lg border border-gray-100">
                                <div className="text-6xl md:text-8xl mb-4 md:mb-6">📦</div>
                                <h3 className="text-xl md:text-2xl font-bold text-gray-700 mb-3 md:mb-4">
                                    No Products Found
                                </h3>
                                <p className="text-gray-500 text-base md:text-lg mb-6 max-w-md mx-auto px-4">
                                    {searchQuery
                                        ? `No products found for "${searchQuery}"`
                                        : selectedCategory
                                            ? `No products found in "${selectedCategory}" category`
                                            : 'No products are currently available.'
                                    }
                                </p>
                                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                    {(selectedCategory || searchQuery) && (
                                        <button
                                            onClick={() => {
                                                setSelectedCategory(null);
                                                clearSearch();
                                            }}
                                            className="bg-[#6366F1] text-white px-6 py-3 md:px-8 md:py-4 rounded-lg md:rounded-xl font-semibold hover:bg-[#4F46E5] transform hover:scale-105 transition-all shadow-lg"
                                        >
                                            Browse All Products
                                        </button>
                                    )}
                                    <button
                                        onClick={() => document.querySelector('input[type="text"]')?.focus()}
                                        className="bg-gray-900 text-white px-6 py-3 md:px-8 md:py-4 rounded-lg md:rounded-xl font-semibold hover:bg-gray-800 transform hover:scale-105 transition-all shadow-lg"
                                    >
                                        Try Different Search
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ProductSectionLight;