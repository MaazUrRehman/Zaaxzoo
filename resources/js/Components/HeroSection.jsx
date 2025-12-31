import React from "react";
import { Link } from "@inertiajs/react";

const HeroSection = () => {
    return (
        <section className="relative bg-gradient-to-br from-indigo-50 via-white to-blue-100 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236366F1' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}></div>
            </div>

            {/* Floating Elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-80 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse animation-delay-2000"></div>

            {/* Main Content */}
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className="text-center lg:text-left">
                        {/* Badge */}
                        <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 mb-6">
                            <span className="w-2 h-2 bg-[#6366F1] rounded-full mr-2 animate-pulse"></span>
                            <span className="text-[#6366F1] text-sm font-semibold">Enterprise Hardware Solutions</span>
                        </div>

                        {/* Main Heading */}
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                            Powering Networks With
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#6366F1] to-blue-500 block">
                                Quality Supplies
                            </span>
                        </h1>

                        {/* Subtitle */}
                        <p className="text-xl text-gray-600 mb-8 max-w-2xl leading-relaxed">
                            Zaaxzoo supplies enterprise-grade networking, server, storage, and telecom hardware from top global brands new, refurbished, and hard-to-find. Fast delivery, tested quality, and pricing built for real-world projects.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                            <Link
                                href="/request-quote"
                                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-[#6366F1] hover:bg-blue-600 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/25"
                            >
                                Request Quote
                                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                </svg>
                            </Link>

                            <Link
                                href="products-page"
                                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-gray-700 border border-indigo-300 hover:border-[#6366F1] hover:bg-indigo-50 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
                            >
                                View Our Products
                                <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-8 max-w-md mx-auto lg:mx-0">
                            <div className="text-center lg:text-left">
                                <div className="text-2xl  font-bold text-gray-900 mb-1">
                                    <svg className="w-6 h-6 text-[#6366F1] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div className="text-sm text-gray-600">Global Sourcing</div>
                            </div>
                            <div className="text-center lg:text-left">
                                <div className="text-2xl font-bold text-gray-900 mb-1">
                                    <svg className="w-6 h-6 text-[#6366F1] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                </div>
                                <div className="text-sm text-gray-600">Rapid Fullfillment</div>
                            </div>

                            <div className="text-center lg:text-left">
                                <div className="text-2xl font-bold text-gray-900 mb-1">
                                    <svg className="w-6 h-6 text-[#6366F1] mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                                    </svg>
                                </div>
                                <div className="text-sm text-gray-600">Dedicated Support Team</div>
                            </div>
                        </div>
                    </div>

                    {/* Visual Content */}
                    <div className="relative">
                        {/* Main Hero Image/Illustration */}
                        <div className="relative z-10 bg-gradient-to-br from-blue-100 to-transparent rounded-3xl p-8 backdrop-blur-sm border border-indigo-200">
                            <img 
                            src="https://media.istockphoto.com/id/1554941925/vector/cloud-computing-service-management-digital-technology-background.jpg?s=612x612&w=0&k=20&c=yX9Mgth6RlCWoOVqVO2m_IzNjT-dLyBYhttMKJ4-GFc=" 
                            alt="Hero Image" 
                            className="w-full h-full object-cover  rounded-lg hover:shadow-2xl hover:scale-105 transition duration-700" />
                        </div>

                        {/* Floating Elements */}
                        <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-300 rounded-2xl rotate-12 opacity-60 animate-float"></div>
                        <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-blue-400 rounded-2xl -rotate-12 opacity-60 animate-float animation-delay-2000"></div>
                    </div>
                </div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                <div className="animate-bounce">
                    <div className="w-6 h-10 border-2 border-[#6366F1] rounded-full flex justify-center">
                        <div className="w-1 h-3 bg-[#6366F1] rounded-full mt-2"></div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px) rotate(12deg); }
                    50% { transform: translateY(-20px) rotate(12deg); }
                }
                .animate-float {
                    animation: float 6s ease-in-out infinite;
                }
                .animation-delay-2000 {
                    animation-delay: 2s;
                }
            `}</style>
        </section>
    );
};

export default HeroSection;