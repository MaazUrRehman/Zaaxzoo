import React from 'react';

const QualityControlComponent = () => {
    const qualityStandards = [
        {
            id: 1,
            title: "Trusted Sourcing",
            description: "Products are selected from verified suppliers and industry-standard channels, ensuring authenticity and proven reliability.",
            icon: "🏆",
            color: "from-blue-500 to-blue-600"
        },
        {
            id: 2,
            title: "Functional Verification",
            description: "High-value or critical products can undergo additional testing to ensure performance and accuracy.",
            icon: "🔬",
            color: "from-green-500 to-green-600"
        },
        {
            id: 3,
            title: "Specification Review",
            description: "All products are confirmed against technical specifications and part numbers before delivery.",
            icon: "📊",
            color: "from-purple-500 to-purple-600"
        },
        {
            id: 4,
            title: "Final Checks",
            description: "Before shipment, every item is inspected for condition, completeness, and secure packaging for safe global delivery.",
            icon: "✅",
            color: "from-[#6366F1] to-[#8B5CF6]"
        }
    ];

    const testingProcesses = [
        {
            stage: "Product Verification",
            tests: ["Confirmation of part numbers, specifications, and condition", "Review of supplier documentation and certifications", "Visual check for any damage or defects"],
            icon: "📦"
        },
        {
            stage: "Functional Checks",
            tests: ["Optional testing for high-value or critical products", "Ensures compatibility and performance before shipment"],
            icon: "⚙️"
        },
        {
            stage: "Final Review",
            tests: ["Verification of order completeness and packaging quality", "Safe and secure packaging for global delivery", "Traceability maintained for every product"],
            icon: "🔍"
        }
    ];

    const qualityMetrics = [
        { value: "99.7%", label: "Quality Acceptance Rate", description: "Consistently maintained across all product lines" },
        { value: "< 0.1%", label: "Defect Rate", description: "Well below industry average standards" },
        { value: "100%", label: "Positive Feedback", description: "Your reliable pursuit of excellence is deeply valued." },
        { value: "100%", label: "Traceability", description: "Full batch and component tracking" }
    ];

    return (
        <section className="bg-gradient-to-br from-white to-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header Section */}
                <div className="text-center mb-16">
                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        Quality <span className="text-[#6366F1]">Control</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Quality isn’t just a standard it’s a guarantee. Every product is carefully sourced and verified to ensure it meets the expected specifications and performs reliably.
                    </p>
                </div>

                {/* Quality Standards Grid */}
                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                        Our Quality <span className="text-[#6366F1]">Standards</span>
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {qualityStandards.map((standard) => (
                            <div 
                                key={standard.id}
                                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 text-center hover:shadow-xl transition-all duration-300 group"
                            >
                                <div className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-r ${standard.color} rounded-2xl flex items-center justify-center text-3xl text-white group-hover:scale-110 transition-transform duration-300`}>
                                    {standard.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#6366F1] transition-colors duration-300">
                                    {standard.title}
                                </h3>
                                <p className="text-gray-600 leading-relaxed text-sm">
                                    {standard.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quality Metrics */}
                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                        Quality <span className="text-[#6366F1]">Metrics</span>
                    </h2>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {qualityMetrics.map((metric, index) => (
                            <div 
                                key={index}
                                className="text-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 hover:shadow-md transition-all duration-300"
                            >
                                <div className="text-3xl font-bold text-[#6366F1] mb-2">{metric.value}</div>
                                <div className="text-lg font-semibold text-gray-900 mb-2">{metric.label}</div>
                                <div className="text-sm text-gray-600">{metric.description}</div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Testing Process */}
                <div className="mb-16">
                    <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
                        Comprehensive <span className="text-[#6366F1]">Testing Process</span>
                    </h2>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {testingProcesses.map((process, index) => (
                            <div 
                                key={index}
                                className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl hover:border-[#6366F1] transition-all duration-300 group"
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-16 h-16 bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] rounded-2xl flex items-center justify-center text-2xl text-white group-hover:scale-110 transition-transform duration-300">
                                        {process.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#6366F1] transition-colors duration-300">
                                        {process.stage}
                                    </h3>
                                </div>
                                
                                <ul className="space-y-3">
                                    {process.tests.map((test, testIndex) => (
                                        <li 
                                            key={testIndex}
                                            className="flex items-center gap-3 text-gray-700 hover:text-gray-900 transition-colors duration-200"
                                        >
                                            <div className="w-2 h-2 bg-[#6366F1] rounded-full"></div>
                                            <span className="text-sm">{test}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Certification Badges */}
                <div className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] rounded-2xl shadow-2xl p-8 lg:p-12 text-white mb-16">
                    <h2 className="text-3xl lg:text-4xl font-bold text-center mb-8">
                        Certified Excellence
                    </h2>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { name: "Verified Products", desc: "Sourced from reliable suppliers and industry-standard channels to ensure authenticity and performance." },
                            { name: "Material & Component Checks", desc: "Key inspections and verification on all incoming products to maintain quality." },
                            { name: "Safe & Secure Handling", desc: "Careful packaging and handling for global shipping, protecting products during transit." },
                            { name: "Environmentally Considerate", desc: "Eco-friendly packaging options and sustainable sourcing practices where possible." }
                        ].map((cert, index) => (
                            <div key={index} className="text-center p-4 bg-white bg-opacity-10 rounded-xl backdrop-blur-sm">
                                <div className="text-2xl font-bold mb-2">{cert.name}</div>
                                <div className="text-sm opacity-90">{cert.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>

                
                {/* Quality Assurance Promise */}
                <div className="mt-16 bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center">
                    <div className="text-6xl mb-6">⭐</div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                        Our Quality Assurance Promise
                    </h3>
                    <p className="text-gray-600 text-lg max-w-3xl mx-auto">
                        Every Zaaxzoo product is carefully verified for authenticity, functionality, and condition. We back our products with reliable support and ensure smooth delivery, giving you confidence in every order.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default QualityControlComponent;