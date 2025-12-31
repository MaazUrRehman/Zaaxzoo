import { Link } from '@inertiajs/react';
import React from 'react';

const FactoryTourComponent = () => {
    const tourSections = [
        {
            id: 1,
            stage: "Stage 1",
            title: "Supplier Verification",
            description: "Every order starts with a strict audit of supplier credentials, product condition, certifications, and packing standards if being sourced.",
            icon: "🔍"
        },
        {
            id: 2,
            stage: "Stage 2",
            title: "Product Inspection",
            description: "Units undergo a visual check to ensure they match the exact requested specs, part numbers, and condition (New / Refurb / Pulls).",
            icon: "⚙️"
        },
        {
            id: 3,
            stage: "Stage 3",
            title: "Testing and Validation",
            description: "Hardware is tested through qualified partners or in-house basic diagnostics to confirm performance and authenticity if needed.",
            icon: "✅"
        },
        {
            id: 4,
            stage: "Stage 4",
            title: "Secure Packaging",
            description: "Products are packed using anti-static, moisture-proof, and shock-protected materials to ensure safe global transit.",
            icon: "🔧"
        },
        {
            id: 5,
            stage: "Stage 5",
            title: "Shipping & Tracking",
            description: "Worldwide delivery with tracking, fast dispatch, and assistance with customs paperwork.",
            icon: "🧪"
        }
    ];

    const stats = [
        { number: "100+", label: "Trusted Global Suppliers" },
        { number: "100+", label: "Countries Global Reach" },
        { number: "10+ Years", label: "Combined Team Experience" },
    ];

    const features = [
        {
            title: "Global Reach",
            description: "Direct sourcing from multiple regions including USA, Europe, Middle East & Asia.",
            icon: "🤖"
        },
        {
            title: "Competitive Pricing",
            description: "Market-driven pricing designed for distributors, MSPs, and enterprise projects.",
            icon: "🌱"
        },
        {
            title: "Hard-to-Find Products",
            description: "Specializing in EOL, legacy, and operator-grade IT and telecom hardware.",
            icon: "🛡️"
        },
        {
            title: "Trusted Partnerships",
            description: "Long-term relationships with clients who rely on consistent quality and reliability.",
            icon: "💡"
        }
    ];

    return (
        <section className="bg-gradient-to-br from-white to-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Our <span className="text-[#6366F1]">Process Map</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
                        Step into the way we handle sourcing, verification, and delivery — a clear, reliable path that ensures you get the right hardware at the right price, every single time.
                    </p>
                </div>

                {/* Stats Section */}
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
                    {stats.map((stat, index) => (
                        <div key={index} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-all duration-300">
                            <div className="text-3xl font-bold text-[#6366F1] mb-2">{stat.number}</div>
                            <div className="text-gray-700 font-semibold">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Factory Tour Sections */}
                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                        <span className="text-[#6366F1]">Process</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {tourSections.map((section, index) => (
                            <div
                                key={section.id}
                                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 hover:shadow-xl hover:border-[#6366F1] transition-all duration-500 group"
                            >
                                {/* Icon Section */}
                                <div className="flex items-center justify-center mb-6">
                                    <div className="bg-gradient-to-br from-[#6366F1] to-blue-500 text-white text-4xl w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                                        {section.icon}
                                    </div>
                                </div>

                                {/* Content Section */}
                                <div className="text-center">
                                    <div className="text-lg font-bold text-[#6366F1] mb-4 group-hover:text-[#6366F1] transition-colors duration-300">
                                        {section.stage}
                                    </div>
                                    <div className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#6366F1] transition-colors duration-300">
                                        {section.title}
                                    </div>
                                    <p className="text-gray-600 leading-relaxed mb-6">
                                        {section.description}
                                    </p>
                                    <div className="flex items-center justify-center gap-4">
                                        <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                                            Step {index + 1}
                                        </span>
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-1 bg-[#6366F1] rounded-full"></div>
                                            <span className="text-xs text-gray-500">
                                                {Math.round((index + 1) / tourSections.length * 100)}%
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Features Grid */}
                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                        Why Partner <span className="text-[#6366F1]">With Us</span>
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl hover:border-[#6366F1] transition-all duration-300 group"
                            >
                                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#6366F1] transition-colors duration-300">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed">
                                    {feature.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Additional Info */}
                <div className='mt-16'>
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                        Core  <span className="text-[#6366F1]">Competencies</span>
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-all duration-300 group">
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🏭</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#6366F1] transition-colors duration-300">IT & Telecom Expertise</h3>
                            <p className="text-gray-600">
                                Routers, Switches, Servers, Radios, Optics, Network Accessories & More.
                            </p>
                        </div>
                        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-all duration-300 group">
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">🌍</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#6366F1] transition-colors duration-300">Documentation Support</h3>
                            <p className="text-gray-600">
                                Pro-forma invoices, HS codes, COO docs, MAWB/HAWB, warranty terms.
                            </p>
                        </div>
                        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-all duration-300 group">
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">⭐</div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#6366F1] transition-colors duration-300">Returns & Replacement Assistance</h3>
                            <p className="text-gray-600">
                                Smooth RMA handling for DOA or warranty claims.
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default FactoryTourComponent;