import React from "react";
import { Link } from "@inertiajs/react";

const AboutHero = () => {
    return (
        <section className="relative bg-gradient-to-br from-indigo-50 via-white to-blue-100 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-30">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%236366F1' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='1'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}></div>
            </div>

            {/* Floating Elements */}
            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-xl opacity-40 animate-pulse animation-delay-2000"></div>

            {/* Main Content */}
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
                <div className="text-center">
                    {/* Badge */}
                    <div className="inline-flex items-center px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 mb-6">
                        <span className="w-2 h-2 bg-[#6366F1] rounded-full mr-2 animate-pulse"></span>
                        <span className="text-[#6366F1] text-sm font-semibold">About Zaaxzoo</span>
                    </div>

                    {/* Main Heading */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                        Our Story & Mission
                    </h1>


                    <div className="max-w-6xl mx-auto mb-10">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Story Statement */}
                            <div className="bg-white rounded-2xl p-8 shadow-lg border border-indigo-100 hover:shadow-blue-400 hover:shadow-50 duration-500">
                                <h2 className="text-2xl font-bold text-[#6366F1] mb-4">Story</h2>
                                <p className="text-lg text-blue-400 hover:text-gray-600 duration-500 leading-relaxed">
                                    We specialize in sourcing and supplying reliable networking and telecom hardware, helping businesses access high-quality solutions from trusted, world-leading brands.
                                </p>
                            </div>

                            {/* Mission Statement */}
                            <div className="bg-white rounded-2xl p-8 shadow-lg border border-indigo-100 hover:shadow-blue-400 hover:shadow-50 duration-500">
                                <h2 className="text-2xl font-bold text-[#6366F1] mb-4">Mission</h2>
                                <p className="text-lg text-blue-400 hover:text-gray-600 duration-500 leading-relaxed">
                                    To empower businesses with reliable and scalable networking and telecom hardware solutions, delivering exceptional value through quality products, expert guidance, and responsive support.
                                </p>
                            </div>


                            {/* Vision Statement */}
                            <div className="bg-white rounded-2xl p-8 shadow-lg border border-indigo-100 hover:shadow-blue-400 hover:shadow-50 duration-500">
                                <h2 className="text-2xl font-bold text-[#6366F1] mb-4">Vision</h2>
                                <p className="text-lg text-blue-400 hover:text-gray-600 duration-500 leading-relaxed">
                                    To be a trusted leader in networking and telecom hardware supply, known for reliability, outstanding customer service, and a commitment to advancing technology for businesses of all sizes.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-2xl mx-auto">
                        <div className="text-center">
                            <div className="text-3xl font-bold text-[#6366F1] mb-2">10+</div>
                            <div className="text-gray-600">Years Experience</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-[#6366F1] mb-2">500+</div>
                            <div className="text-gray-600">Happy Clients</div>
                        </div>
                        <div className="text-center">
                            <div className="text-3xl font-bold text-[#6366F1] mb-2">24/7</div>
                            <div className="text-gray-600">Support</div>
                        </div>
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
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-20px); }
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

export default AboutHero;