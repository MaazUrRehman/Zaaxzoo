// resources/js/Components/Footer.jsx

import { Link } from '@inertiajs/react';

export default function Footer() {
    return (
        <footer className="bg-gradient-to-br from-gray-900 to-black text-gray-300 border-t border-gray-700">
            <div className="max-w-[80%] mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
                {/* Company Information */}
                <div>
                    <h2 className="text-white text-lg font-semibold mb-4 relative">
                        Zaaxzoo
                        <span className="absolute -bottom-2 left-0 w-8 h-[2px] bg-[#6366F1] rounded-full"></span>
                    </h2>
                    <div className="space-y-3">
                        <p className="text-sm leading-relaxed">
                            Your trusted partner for premium telecom systems and enterprise IT hardware. We deliver dependable quality, consistent reliability, and responsive global support. As your long-term partner, we continue supplying high-grade telecom and IT hardware solutions with the same commitment to performance, trust, and exceptional worldwide service.
                        </p>

                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h2 className="text-white text-lg font-semibold mb-4 relative">
                        Quick Links
                        <span className="absolute -bottom-2 left-0 w-8 h-[2px] bg-[#6366F1] rounded-full"></span>
                    </h2>
                    <ul className="space-y-3">
                        <li>
                            <Link
                                href={route('home')}
                                className="hover:text-[#6366F1] transition-all duration-300 hover:translate-x-1 inline-block"
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={route('products-page')}
                                className="hover:text-[#6366F1] transition-all duration-300 hover:translate-x-1 inline-block"
                            >
                                Products
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={route('about')}
                                className="hover:text-[#6366F1] transition-all duration-300 hover:translate-x-1 inline-block"
                            >
                                About Us
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={route('requestquote')}
                                className="hover:text-[#6366F1] transition-all duration-300 hover:translate-x-1 inline-block"
                            >
                                Contact Us
                            </Link>
                        </li>
                        <li>
                            <Link
                                href={route('qualitycontrol')}
                                className="hover:text-[#6366F1] transition-all duration-300 hover:translate-x-1 inline-block"
                            >
                                Quality Control
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Our Services */}
                <div>
                    <h2 className="text-white text-lg font-semibold mb-4 relative">
                        Our Services
                        <span className="absolute -bottom-2 left-0 w-8 h-[2px] bg-[#6366F1] rounded-full"></span>
                    </h2>
                    <ul className="space-y-3">
                        <li className="hover:text-[#6366F1] transition-colors duration-300">
                            IT & Telecom Hardware Supply
                        </li>
                        <li className="hover:text-[#6366F1] transition-colors duration-300">
                            Logistics & Shipping Management
                        </li>
                        <li className="hover:text-[#6366F1] transition-colors duration-300">
                            License Provisioning & Activation
                        </li>
                        <li className="hover:text-[#6366F1] transition-colors duration-300">
                            Custom Procurement Solutions
                        </li>
                        <li className="hover:text-[#6366F1] transition-colors duration-300">
                            Quality Assurance
                        </li>
                        <li className="hover:text-[#6366F1] transition-colors duration-300">
                            Industrial Equipment Sourcing
                        </li>
                        <li className="hover:text-[#6366F1] transition-colors duration-300">
                            Testing & Repair Options
                        </li>
                    </ul>
                </div>

                {/* Business Info */}
                <div>
                    <h2 className="text-white text-lg font-semibold mb-4 relative">
                        Business Hours
                        <span className="absolute -bottom-2 left-0 w-8 h-[2px] bg-[#6366F1] rounded-full"></span>
                    </h2>
                    <ul className="space-y-3 text-sm">
                        <li className="flex justify-between">
                            <span>Monday–Friday, </span>
                            <span className="text-[#6366F1]">8:00 AM – 4:00 PM MT</span>
                        </li>
                        <li className="flex justify-between">
                            <span>Weekends: </span>
                            <span className="text-[#6366F1]">Email Support</span>
                        </li>
                    </ul>

                    <div className="mt-6 pt-4 border-t border-gray-700">
                        <h3 className="text-white text-md font-semibold mb-3">Contact Info</h3>
                        <div className="space-y-2 text-sm">
                            <div className="flex items-center space-x-2">
                                {/* Location Icon */}
                                <svg className="w-4 h-4 text-[#6366F1] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                </svg>
                                <span className='hover:text-[#6366F1] transition-colors'>11828 E Maplewood Ave
                                    Greenwood Village CO 80111 USA</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                {/* Phone Icon */}
                                <svg className="w-4 h-4 text-[#6366F1] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                </svg>
                                <span className='hover:text-[#6366F1] transition-colors'>716-214-5927</span>
                            </div>
                            <div className="flex items-center space-x-2">
                                {/* Email Icon */}
                                <svg className="w-4 h-4 text-[#6366F1] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                </svg>
                                <Link href={route('requestquote')} className='hover:text-[#6366F1] transition-colors'>support@zaaxzoo.com</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Divider */}
            <div className="border-t border-gray-700 mt-10"></div>

            {/* Contact & Bottom Bar */}
            <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                <div className="flex flex-col sm:flex-row gap-6 text-sm">
                    <Link
                        href={route('requestquote')}
                        className="hover:text-[#6366F1] transition-all duration-300 hover:translate-x-1 inline-block font-semibold"
                    >
                        Request A Quote
                    </Link>
                    <Link
                        href={route('policies')}
                        className="hover:text-[#6366F1] transition-all duration-300 hover:translate-x-1 inline-block"
                    >
                        Privacy Policy
                    </Link>
                    <Link
                        href={route('policies')}
                        className="hover:text-[#6366F1] transition-all duration-300 hover:translate-x-1 inline-block"
                    >
                        Terms of Service
                    </Link>
                    <Link
                        href={route('policies')}
                        className="hover:text-[#6366F1] transition-all duration-300 hover:translate-x-1 inline-block"
                    >
                        Technical Support
                    </Link>
                </div>

                <div className="text-gray-400 text-sm text-center md:text-right">
                    © {new Date().getFullYear()}{' '}
                    <span className="text-[#6366F1] font-bold">Zaaxzoo</span>. All Rights Reserved.
                    <div className="mt-1 text-xs">
                        Leading Supplier of Telecom & Industrial Equipment
                    </div>
                </div>
            </div>

            {/* Additional Footer Info */}
            <div className="bg-gradient-to-r from-gray-800 to-black border-t border-gray-700">
                <div className="max-w-7xl mx-auto px-6 py-4">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center text-xs text-gray-400">
                        <div className="flex items-center justify-center space-x-2">
                            {/* Shield Icon */}
                            <svg className="w-4 h-4 text-[#6366F1] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span>Quality Guaranteed</span>
                        </div>
                        <div className="flex items-center justify-center space-x-2">
                            {/* Shipping Icon */}
                            <svg className="w-4 h-4 text-[#6366F1] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                                <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1v-1a1 1 0 011-1h2a1 1 0 011 1v1a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H19a1 1 0 001-1V5a1 1 0 00-1-1H3zm11 3a1 1 0 01-1 1H7a1 1 0 01-1-1V5a1 1 0 011-1h6a1 1 0 011 1v2z" />
                            </svg>
                            <span>Global Shipping</span>
                        </div>
                        <div className="flex items-center justify-center space-x-2">
                            {/* Headset Icon */}
                            <svg className="w-4 h-4 text-[#6366F1] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-2 0c0 .993-.241 1.929-.668 2.754l-1.524-1.525a3.997 3.997 0 00.078-2.183l1.562-1.562C15.802 8.249 16 9.1 16 10zm-5.165 3.913l1.58 1.58A5.98 5.98 0 0110 16a5.976 5.976 0 01-2.516-.552l1.562-1.562a4.006 4.006 0 001.789.027zm-4.677-2.796a4.002 4.002 0 01-.041-2.08l-.08.08-1.53-1.533A5.98 5.98 0 004 10c0 .954.223 1.856.619 2.657l1.54-1.54zm1.088-6.45A5.974 5.974 0 0110 4c.954 0 1.856.223 2.657.619l-1.54 1.54a4.002 4.002 0 00-2.346.033L7.246 4.668zM12 10a2 2 0 11-4 0 2 2 0 014 0z" clipRule="evenodd" />
                            </svg>
                            <span>24/7 Support</span>
                        </div>
                        <div className="flex items-center justify-center space-x-2">
                            {/* Award Icon */}
                            <svg className="w-4 h-4 text-[#6366F1] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z" clipRule="evenodd" />
                            </svg>
                            <span>Certified Products</span>
                        </div>
                    </div>
                </div>
            </div>

            
        </footer>
    );
}