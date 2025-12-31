import { Link } from '@inertiajs/react';
import { React, useState, useEffect } from 'react';
import Introduction from '@/Components/IntroComponent';
import History from '@/Components/HistoryComponent';
import Services from '@/Components/ServiceComponent';

const AboutUsDetails = ({ products = [], categories = [] }) => {

    const [activeTab, setActiveTab] = useState('introduction');
    const [categoryCounts, setCategoryCounts] = useState({});

    // Calculate product counts for each category
    useEffect(() => {
        if (products && categories) {
            const counts = {};

            // Calculate counts for each category
            categories.forEach(category => {
                const categoryTitle = category.title?.toString().toLowerCase().trim();
                const count = products.filter(product =>
                    product.brand_name?.toString().toLowerCase().trim() === categoryTitle
                ).length;
                counts[category.title] = count;
            });

            setCategoryCounts(counts);
        }
    }, [products, categories]);

    // Get total number of products
    const totalProducts = products?.length || 0;

    // Get unique categories with counts
    const categoryList = categories?.map(category => ({
        name: category.title,
        count: categoryCounts[category.title] || 0
    })).filter(cat => cat.count > 0) || [];


    return (

        <section className="bg-white py-12">
            {/* Header Section */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Company <span className="text-[#6366F1]">Details</span>
                    </h1>
                </div>
            <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-4 gap-8">

                {/* Sidebar - Dynamic Categories */}
                <aside className="lg:col-span-1">
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 sticky top-6">
                        <h3 className="text-xl font-bold mb-6 pb-3 border-b-2 border-[#6366F1] text-gray-900">
                            PRODUCT CATEGORIES
                        </h3>

                        {/* All Categories Item */}
                        <div className="mb-4">
                            <div className="flex justify-between items-center p-4 rounded-xl bg-gradient-to-r from-gray-800 to-gray-900 hover:from-[#6366F1] hover:to-blue-500 transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer group">
                                <span className="font-semibold text-white group-hover:text-white">
                                    ALL CATEGORIES
                                </span>
                                <span className="text-xs bg-gray-700 group-hover:bg-white text-gray-300 group-hover:text-[#6366F1] px-3 py-1 rounded-full transition-all font-bold">
                                    {categoryList.length}
                                </span>
                            </div>
                        </div>

                        {/* Categories List */}
                        <ul className="space-y-3">
                            {categoryList.map((category) => (
                                <li key={category.name} className="group">
                                    <div className="flex justify-between items-center p-4 rounded-xl bg-gray-50 hover:bg-[#6366F1] transition-all duration-300 hover:shadow-lg hover:scale-105 cursor-pointer border border-gray-200 hover:border-transparent">
                                        <span className="font-semibold text-gray-700 group-hover:text-white">
                                            {category.name}
                                        </span>
                                        <span className="text-xs bg-gray-200 group-hover:bg-white text-gray-600 group-hover:text-[#6366F1] px-3 py-1 rounded-full transition-all font-bold min-w-8 text-center">
                                            {category.count}
                                        </span>
                                    </div>
                                </li>
                            ))}
                        </ul>

                        {/* Quick Stats */}
                        <div className="mt-8 border-t border-gray-200 pt-6">
                            <h4 className="text-lg font-semibold mb-4 text-gray-900">Quick Stats</h4>
                            <div className="space-y-3 text-sm">
                                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                    <span className="text-gray-700">Total Categories</span>
                                    <span className="bg-[#6366F1] text-white px-3 py-1 rounded-full text-xs font-bold">
                                        {categoryList.length}
                                    </span>
                                </div>
                                <div className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                    <span className="text-gray-700">Total Products</span>
                                    <span className="bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-bold">
                                        {products?.length || 0}
                                    </span>
                                </div>
                            </div>
                        </div>

                    </div>
                </aside>

                {/* Main Content */}
                <div className="lg:col-span-3 space-y-8">

                    {/* Company Information Tabs */}
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                        {/* Tabs Navigation */}
                        <div className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-200">
                            <div className="flex overflow-x-auto">
                                {[
                                    { key: 'introduction', label: 'Introduction', icon: '🏢' },
                                    { key: 'history', label: 'Our Journey', icon: '📜' },
                                    { key: 'services', label: 'Our Services', icon: '⚡' },
                                ].map((tab) => (
                                    <button
                                        key={tab.key}
                                        onClick={() => setActiveTab(tab.key)}
                                        className={`flex items-center px-6 py-4 font-semibold transition-all duration-300 whitespace-nowrap ${activeTab === tab.key
                                            ? 'bg-[#6366F1] text-white border-b-2 border-[#6366F1]'
                                            : 'text-gray-600 hover:text-[#6366F1] hover:bg-gray-100'
                                            }`}
                                    >
                                        <span className="mr-2 text-lg">{tab.icon}</span>
                                        {tab.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Tab Content */}
                        <div className="p-8">
                            <div className="transition-all duration-300">
                                {activeTab === 'introduction' && <Introduction />}
                                {activeTab === 'history' && <History />}
                                {activeTab === 'services' && <Services />}
                            </div>
                        </div>
                    </div>

                    {/* Call to Action */}
                    <div className="bg-gradient-to-r from-[#6366F1] to-blue-500 rounded-2xl shadow-xl p-8 text-center">
                        <h3 className="text-2xl font-bold text-white mb-4">
                            Ready to Get Started?
                        </h3>
                        <p className="text-white text-lg mb-6 opacity-90">
                            Explore our wide range of telecom products and services
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href="products-page"
                                className="bg-white text-[#6366F1] px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transform hover:scale-105 transition-all duration-300 shadow-lg"
                            >
                                Browse Products
                            </Link>
                            <Link
                                href="request-quote"
                                className="bg-gray-900 text-white px-8 py-3 rounded-xl font-semibold hover:bg-black transform hover:scale-105 transition-all duration-300 shadow-lg border border-gray-700"
                            >
                                Request A Consultant
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutUsDetails;