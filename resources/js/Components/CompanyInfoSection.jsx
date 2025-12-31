import { Link } from '@inertiajs/react';
import React from 'react';

const CompanyInfoSection = ({ companyData, news, contactInfo }) => {
    // Default data in case props are not provided
    const defaultCompanyData = {
        description: "Zaaxzoo is a trusted supplier of high-quality electronic hardware, specializing in networking and telecom equipment from top global brands including Huawei and Cisco. We help businesses, data centers, and resellers strengthen their infrastructure with reliable, performance-driven solutions that are sourced, tested, and delivered with integrity Our approach is simple: authentic products, competitive pricing, and a customer-first mindset. Whether it’s fast-moving hardware, hard-to-find telecom units, or bulk procurement requirements, we make the buying experience smooth, transparent, and consistent. That commitment has earned us long-term partnerships across industries and markets worldwide.",
        buildingImage: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80",
        learnMoreLink: "/about-us"
    };

    const defaultNews = [
        {
            title: "ZaaxZoo Exploring Opportunities to Strengthen Global Partnership Network",
            date: "November 22, 2024",
        },
        {
            title: "ZaaxZoo Begins Development of New Marketplace Integration Platform",
            date: "December 20, 2024",
        },
        {
            title: "ZaaxZoo to Enhance Customer Support Infrastructure Across Key Regions",
            date: "Febuary  28, 2025",
        },
        {
            title: "ZaaxZoo working on Upgrades Infrastructure to Enhance Client Experience",
            date: "March 12, 2025",
        },
        {
            title: "Zaaxzoo Q2 2025 Operational Performance Shows Strong Growth Momentum",
            date: "July 10, 2025",
        },
        {
            title: "ZaaxZoo Expands Team with  Experienced Industry Specialists",
            date: "August 05, 2025",
        }
    ];

    const defaultContactInfo = {
        email: "support@zaaxzoo.com",
        phone: "716-214-5927",
        address: "11828 E Maplewood Ave\nGreenwood Village CO 80111 USA",
        serviceImage: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80"
    };

    // Use provided data or fall back to defaults
    const company = companyData || defaultCompanyData;
    const newsItems = news || defaultNews;
    const contact = contactInfo || defaultContactInfo;

    return (
        <section className="bg-gradient-to-br from-white to-gray-50 py-16">
            <div className="max-w-7xl mx-auto px-6 lg:px-8">
                {/* Header Section */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                        About <span className="text-[#6366F1]">Our Company</span>
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Learn more about ZaaxZoo, stay updated with our latest news, and get in touch with our team
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Company Profile Column */}
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 group hover:shadow-2xl transition-all duration-500">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#6366F1]">
                            Company Profile
                        </h3>
                        
                        <p className="text-gray-600 mb-6 leading-relaxed text-lg">
                            {company.description}
                        </p>
                        
                        <div className="space-y-4 mb-6">
                            <div className="flex items-center space-x-3">
                                <div className="w-3 h-3 bg-[#6366F1] rounded-full"></div>
                                <span className="text-gray-700"><span className='text-gray-700 font-bold'>Customer Feedback:</span> 100% Positive </span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="w-3 h-3 bg-[#6366F1] rounded-full"></div>
                                <span className="text-gray-700"><span className='text-gray-700 font-bold'>Reliable Delivery:</span> 99% On-Time Fulfillment</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="w-3 h-3 bg-[#6366F1] rounded-full"></div>
                                <span className="text-gray-700"><span className='text-gray-700 font-bold'>Global Reach:</span>  10+ Countries</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="w-3 h-3 bg-[#6366F1] rounded-full"></div>
                                <span className="text-gray-700"><span className='text-gray-700 font-bold'>Client Retention: </span>80%+</span>
                            </div>
                            <div className="flex items-center space-x-3">
                                <div className="w-3 h-3 bg-[#6366F1] rounded-full"></div>
                                <span className="text-gray-700"><span className='text-gray-700 font-bold'>Industry Expertise:</span> 10+ Years Combined</span>
                            </div>
                        </div>
                    </div>

                    {/* Company News Column */}
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 group hover:shadow-2xl transition-all duration-500">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#6366F1]">
                            Company News
                        </h3>
                        
                        <div className="space-y-2">
                            {newsItems.map((newsItem, index) => (
                                <div 
                                    key={index}
                                    className="border-b border-gray-200 pb-6 last:border-b-0 last:pb-0 group/news"
                                >
                                    <div className="flex items-start space-x-4">
                                        <div className="flex-shrink-0">
                                            <div className="w-3 h-3 bg-[#6366F1] rounded-full mt-2"></div>
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-lg font-semibold text-gray-900 group-hover/news:text-[#6366F1] transition-colors duration-300 mb-2">
                                                {newsItem.title}
                                            </h4>
                                            <p className="text-sm text-gray-500 mb-3">
                                                {newsItem.date}
                                            </p>
                                            
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                    </div>

                    {/* Contact Us Column */}
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 group hover:shadow-2xl transition-all duration-500">
                        <h3 className="text-2xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-[#6366F1]">
                            Contact Us
                        </h3>
                        
                        {/* Contact Information */}
                        <div className="space-y-4 mb-6">
                            <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300">
                                <div className="flex-shrink-0 w-10 h-10 bg-[#6366F1] rounded-full flex items-center justify-center">
                                    <span className="text-white font-bold">✉</span>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Email</p>
                                    <a 
                                        href={`mailto:${contact.email}`}
                                        className="text-gray-900 font-semibold hover:text-[#6366F1] transition-colors duration-300"
                                    >
                                        {contact.email}
                                    </a>
                                </div>
                            </div>
                            
                            <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300">
                                <div className="flex-shrink-0 w-10 h-10 bg-[#6366F1] rounded-full flex items-center justify-center">
                                    <span className="text-white font-bold">📞</span>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Phone</p>
                                    <a 
                                        href={`tel:${contact.phone}`}
                                        className="text-gray-900 font-semibold hover:text-[#6366F1] transition-colors duration-300"
                                    >
                                        {contact.phone}
                                    </a>
                                </div>
                            </div>
                            
                            <div className="flex items-center space-x-4 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300">
                                <div className="flex-shrink-0 w-10 h-10 bg-[#6366F1] rounded-full flex items-center justify-center">
                                    <span className="text-white font-bold">📍</span>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Address</p>
                                    <span className="text-gray-900 font-semibold text-sm">
                                        {contact.address}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Customer Service Image */}
                        <div className="relative overflow-hidden rounded-xl mb-4">
                            <img
                                src={contact.serviceImage}
                                alt="TechInnovate Customer Service Team"
                                className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-700"
                                onError={(e) => {
                                    e.target.src = 'https://via.placeholder.com/400x200/f8fafc/64748b?text=Customer+Service+Team';
                                }}
                            />
                            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all duration-500"></div>
                        </div>

                        {/* Contact Button */}
                        <Link
                            href="/request-quote"
                            className="w-full bg-[#6366F1] text-white text-center px-6 py-3 rounded-xl font-semibold hover:bg-[#4F46E5] transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl block mt-4"
                        >
                            Get In Touch Today
                        </Link>

                        <p className="text-center text-lg text-gray-600 mt-4 pt-4 border-t border-gray-100 leading-relaxed">
                            <span className="font-semibold text-gray-800">Our Commitment:</span> At Zaaxzoo, we strengthen infrastructure with reliable hardware, 
                            transparent sourcing, and customer-first service. From fast-moving inventory to hard-to-find telecom units, 
                            we deliver consistency that builds <span className="text-[#6366F1] font-medium">long-term partnerships across industries.</span>
                        </p>
                    </div>
                </div>

                {/* Additional Info Section */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] p-6 rounded-2xl text-white text-center shadow-lg">
                        <div className="text-3xl font-bold mb-2">24/7</div>
                        <div className="text-lg opacity-90">Customer Support</div>
                    </div>
                    <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-6 rounded-2xl text-white text-center shadow-lg">
                        <div className="text-3xl font-bold mb-2">100%</div>
                        <div className="text-lg opacity-90">Satisfaction Guaranteed</div>
                    </div>
                    <div className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] p-6 rounded-2xl text-white text-center shadow-lg">
                        <div className="text-3xl font-bold mb-2">ISO 27001</div>
                        <div className="text-lg opacity-90">Quality Certified</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CompanyInfoSection;