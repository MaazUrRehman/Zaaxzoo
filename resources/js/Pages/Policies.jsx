import Footer from '@/Components/Footer';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { useState } from 'react';

export default function LegalAndSupport({ activeTab = 'privacy' }) {
    const [currentTab, setCurrentTab] = useState(activeTab);

    const tabs = [
        { id: 'privacy', name: 'Privacy Policy', icon: '🔒' },
        { id: 'terms', name: 'Terms of Service', icon: '📝' },
        { id: 'support', name: 'Technical Support', icon: '🔧' },
    ];

    return (
        <AuthenticatedLayout>
            <Head title={`${tabs.find(tab => tab.id === currentTab)?.name} - Zaaxzoo`} />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 py-8">
                <div className="max-w-[80%] mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header Section */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            Legal & Support
                        </h1>
                        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                            Your trust and satisfaction are our top priorities
                        </p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-10 gap-8">
                        {/* Navigation Sidebar */}
                        <div className="lg:col-span-3">
                            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden sticky top-8">
                                {/* Sidebar Header */}
                                <div className="bg-gradient-to-r from-[#6366F1] to-blue-500 px-6 py-4">
                                    <h2 className="text-xl font-bold text-white text-center">
                                        Quick Links
                                    </h2>
                                </div>

                                {/* Navigation Items */}
                                <div className="p-4">
                                    <nav className="space-y-2">
                                        {tabs.map((tab) => (
                                            <button
                                                key={tab.id}
                                                onClick={() => setCurrentTab(tab.id)}
                                                className={`w-full text-left px-4 py-3 rounded-lg transition-all duration-300 flex items-center space-x-3 ${
                                                    currentTab === tab.id
                                                        ? 'bg-blue-50 text-[#6366F1] border border-blue-200 shadow-sm'
                                                        : 'text-gray-700 hover:bg-gray-50 hover:text-[#6366F1]'
                                                }`}
                                            >
                                                <span className="text-lg">{tab.icon}</span>
                                                <span className="font-semibold">{tab.name}</span>
                                            </button>
                                        ))}
                                    </nav>

                                    {/* Contact Info */}
                                    <div className="mt-8 p-4 bg-gray-50 rounded-lg border border-gray-200">
                                        <h3 className="font-semibold text-gray-900 mb-3">Need Help?</h3>
                                        <div className="space-y-2 text-sm">
                                            <div className="flex items-center space-x-2">
                                                <svg className="w-4 h-4 text-[#6366F1] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                                </svg>
                                                <span>716-214-5927</span>
                                            </div>
                                            <div className="flex items-center space-x-2">
                                                <svg className="w-4 h-4 text-[#6366F1] flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                                </svg>
                                                <span>support@zaaxzoo.com</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Content Section */}
                        <div className="lg:col-span-7">
                            <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden">
                                {/* Content Header */}
                                <div className="bg-gradient-to-r from-[#6366F1] to-blue-500 px-8 py-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h2 className="text-2xl font-bold text-white mb-2">
                                                {tabs.find(tab => tab.id === currentTab)?.name}
                                            </h2>
                                            <p className="text-white opacity-90">
                                                Last updated: {new Date().toLocaleDateString('en-US', { 
                                                    year: 'numeric', 
                                                    month: 'long', 
                                                    day: 'numeric' 
                                                })}
                                            </p>
                                        </div>
                                        <div className="bg-white rounded-full p-3">
                                            <span className="text-2xl">
                                                {tabs.find(tab => tab.id === currentTab)?.icon}
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {/* Content Body */}
                                <div className="p-8">
                                    {currentTab === 'privacy' && <PrivacyPolicyContent />}
                                    {currentTab === 'terms' && <TermsOfServiceContent />}
                                    {currentTab === 'support' && <TechnicalSupportContent />}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <Footer />
        </AuthenticatedLayout>
    );
}

// Privacy Policy Content Component
function PrivacyPolicyContent() {
    return (
        <div className="space-y-8">
            <div className="prose max-w-none">
                <p className="text-lg text-gray-700 leading-relaxed">
                    At Zaaxzoo, we are committed to protecting your privacy and ensuring the security of your personal information. 
                    This Privacy Policy explains how we collect, use, and safeguard your data.
                </p>

                <div className="space-y-6">
                    <Section title="1. Information We Collect">
                        <ul className="list-disc list-inside space-y-2 text-gray-700">
                            <li>Personal identification information (Name, email address, phone number)</li>
                            <li>Business information (Company name, address, industry)</li>
                            <li>Communication data (Inquiries, quotes, support requests)</li>
                            <li>Technical data (IP address, browser type, device information)</li>
                        </ul>
                    </Section>

                    <Section title="2. How We Use Your Information">
                        <ul className="list-disc list-inside space-y-2 text-gray-700">
                            <li>Process your inquiries and provide quotes</li>
                            <li>Deliver products and services</li>
                            <li>Provide customer support and technical assistance</li>
                            <li>Improve our website and services</li>
                            <li>Send important updates and marketing communications (with your consent)</li>
                        </ul>
                    </Section>

                    <Section title="3. Data Security">
                        <p className="text-gray-700">
                            We implement appropriate security measures to protect your personal information against 
                            unauthorized access, alteration, disclosure, or destruction. All data is encrypted and 
                            stored on secure servers.
                        </p>
                    </Section>

                    <Section title="4. Your Rights">
                        <p className="text-gray-700">
                            You have the right to access, correct, or delete your personal information. 
                            You may also object to or restrict certain processing activities. 
                            Contact us at <span className="text-[#6366F1] font-semibold">support@zaaxzoo.com</span> to exercise these rights.
                        </p>
                    </Section>
                </div>
            </div>
        </div>
    );
}

// Terms of Service Content Component
function TermsOfServiceContent() {
    return (
        <div className="space-y-8">
            <div className="prose max-w-none">
                <p className="text-lg text-gray-700 leading-relaxed">
                    These Terms of Service govern your use of Zaaxzoo website and services. 
                    By accessing our site or using our services, you agree to these terms.
                </p>

                <div className="space-y-6">
                    <Section title="1. Acceptance of Terms">
                        <p className="text-gray-700">
                            By accessing and using Zaaxzoo website and services, you acknowledge that you have read, 
                            understood, and agree to be bound by these Terms of Service.
                        </p>
                    </Section>

                    <Section title="2. Services Provided">
                        <ul className="list-disc list-inside space-y-2 text-gray-700">
                            <li>Telecom equipment sales and distribution</li>
                            <li>Technical support and consultation</li>
                            <li>Custom solutions and product sourcing</li>
                            <li>Global shipping and logistics</li>
                        </ul>
                    </Section>

                    <Section title="3. Intellectual Property">
                        <p className="text-gray-700">
                            All content on this website, including text, graphics, logos, and product information, 
                            is the property of Zaaxzoo and is protected by intellectual property laws.
                        </p>
                    </Section>

                    <Section title="4. Limitation of Liability">
                        <p className="text-gray-700">
                            Zaaxzoo shall not be liable for any indirect, incidental, special, or consequential 
                            damages arising from the use of our services or products.
                        </p>
                    </Section>

                    <Section title="5. Governing Law">
                        <p className="text-gray-700">
                            These terms shall be governed by and construed in accordance with the laws of the 
                            jurisdiction where Zaaxzoo is established.
                        </p>
                    </Section>
                </div>
            </div>
        </div>
    );
}

// Technical Support Content Component
function TechnicalSupportContent() {
    return (
        <div className="space-y-8">
            <div className="prose max-w-none">
                <p className="text-lg text-gray-700 leading-relaxed">
                    Our technical support team is dedicated to ensuring your complete satisfaction with our products and services. 
                    We're here to help you with any technical challenges you may encounter.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                    <SupportCard
                        icon="📞"
                        title="Phone Support"
                        description="Immediate assistance for urgent technical issues"
                        contact="+1 (303) 800 6160"
                        hours="24/7 Emergency Support"
                    />
                    <SupportCard
                        icon="✉️"
                        title="Email Support"
                        description="Detailed technical assistance and documentation"
                        contact="sales@quicsolutionz.net"
                        hours="Response within 4 hours"
                    />
                </div>

                <div className="space-y-6">
                    <Section title="Support Services">
                        <ul className="list-disc list-inside space-y-2 text-gray-700">
                            <li>Product installation and configuration guidance</li>
                            <li>Troubleshooting and technical issue resolution</li>
                            <li>Product compatibility verification</li>
                            <li>Performance optimization recommendations</li>
                            <li>Warranty claims and service requests</li>
                        </ul>
                    </Section>

                    <Section title="Response Times">
                        <div className="space-y-3">
                            <div className="flex justify-between items-center py-2 px-3 bg-blue-50 rounded-lg border border-blue-200">
                                <span className="font-semibold text-gray-700">Emergency Issues</span>
                                <span className="text-sm font-bold text-[#6366F1]">Immediate</span>
                            </div>
                            <div className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg border border-gray-200">
                                <span className="font-semibold text-gray-700">High Priority</span>
                                <span className="text-sm font-bold text-gray-700">Within 2 hours</span>
                            </div>
                            <div className="flex justify-between items-center py-2 px-3 bg-gray-50 rounded-lg border border-gray-200">
                                <span className="font-semibold text-gray-700">Standard Issues</span>
                                <span className="text-sm font-bold text-gray-700">Within 4 hours</span>
                            </div>
                        </div>
                    </Section>

                    <Section title="Documentation & Resources">
                        <p className="text-gray-700 mb-4">
                            Access our comprehensive technical documentation and resources:
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <ResourceLink title="Product Manuals" description="Detailed product documentation" />
                            <ResourceLink title="Installation Guides" description="Step-by-step setup instructions" />
                            <ResourceLink title="Troubleshooting FAQs" description="Common issues and solutions" />
                            <ResourceLink title="Technical Specifications" description="Detailed product specifications" />
                        </div>
                    </Section>
                </div>
            </div>
        </div>
    );
}

// Reusable Section Component
function Section({ title, children }) {
    return (
        <div className="border-l-4 border-[#6366F1] pl-4">
            <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
            {children}
        </div>
    );
}

// Support Card Component
function SupportCard({ icon, title, description, contact, hours }) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
            <div className="flex items-start space-x-4">
                <span className="text-2xl">{icon}</span>
                <div className="flex-1">
                    <h4 className="font-bold text-gray-900 mb-2">{title}</h4>
                    <p className="text-gray-600 text-sm mb-3">{description}</p>
                    <div className="space-y-1 text-sm">
                        <div className="font-semibold text-[#6366F1]">{contact}</div>
                        <div className="text-gray-500">{hours}</div>
                    </div>
                </div>
            </div>
        </div>
    );
}

// Resource Link Component
function ResourceLink({ title, description }) {
    return (
        <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors duration-200 cursor-pointer group">
            <svg className="w-5 h-5 text-[#6366F1] group-hover:scale-110 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <div>
                <div className="font-semibold text-gray-900 group-hover:text-[#6366F1] transition-colors duration-200">{title}</div>
                <div className="text-sm text-gray-600">{description}</div>
            </div>
        </div>
    );
}