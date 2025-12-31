export default function Services() {
    const services = [
        {
            icon: "📡",
            title: "Hardware Supply",
            description: "We provide a wide range of IT and telecom equipment from top brands.",
            features: ["New & certified refurbished units", "Reliable product delivery", "Global delivery and logistics support"]
        },
        {
            icon: "🔧",
            title: "Quality Assurance",
            description: "All products undergo strict checks to ensure reliability and performance.",
            features: ["Performance verification for all units", "Certified refurbishment for used equipment", "30-day standard warranty on most refurbished units"]
        },
        {
            icon: "💡",
            title: "Expert Guidance",
            description: "We help you choose the right hardware for your network needs.",
            features: ["Product selection support", "Compatibility advice", "Deployment guidance"]
        },
        {
            icon: "🔄",
            title: "Custom Procurement",
            description: "Flexible sourcing solutions for businesses of any size.",
            features: ["Bulk procurement ", "Tailored delivery and logistics", "Inventory management assistance"]
        },
        {
            icon: "⚡",
            title: "Reliable Support",
            description: "Responsive post-sale support for peace of mind.",
            features: ["Assistance with product issues", "Warranty support", "Replacement guidance"]
        },
    ];

    return (
        <div className="text-gray-700 space-y-8">
            {/* Header Section */}
            <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Services</h3>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                    Trusted IT and telecom hardware solutions to keep your business running smoothly, with reliable sourcing, quality assurance, and responsive support.
                </p>
            </div>

            {/* Services Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => (
                    <div 
                        key={index}
                        className="bg-white rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:border-[#6366F1] group overflow-hidden"
                    >
                        <div className="p-6">
                            {/* Service Icon */}
                            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            
                            {/* Service Title */}
                            <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#6366F1] transition-colors duration-300">
                                {service.title}
                            </h4>
                            
                            {/* Service Description */}
                            <p className="text-gray-600 mb-4 leading-relaxed">
                                {service.description}
                            </p>
                            
                            {/* Service Features */}
                            <ul className="space-y-2">
                                {service.features.map((feature, featureIndex) => (
                                    <li key={featureIndex} className="flex items-start text-sm text-gray-600">
                                        <span className="text-[#6366F1] mr-2">✓</span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        {/* Hover Effect Border */}
                        <div className="h-1 bg-gradient-to-r from-transparent via-[#6366F1] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                ))}
            </div>

            {/* Service Process */}
            <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl shadow-lg p-8 border border-gray-200">
                <h4 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Service Process</h4>
                <div className="grid md:grid-cols-4 gap-4">
                    <div className="text-center">
                        <div className="w-12 h-12 bg-[#6366F1] text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-3">
                            1
                        </div>
                        <h5 className="font-semibold text-gray-900 mb-2">Consultation</h5>
                        <p className="text-gray-600 text-sm">Understand your hardware requirements</p>
                    </div>
                    <div className="text-center">
                        <div className="w-12 h-12 bg-[#6366F1] text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-3">
                            2
                        </div>
                        <h5 className="font-semibold text-gray-900 mb-2">Sourcing</h5>
                        <p className="text-gray-600 text-sm">Procure reliable products from top brands</p>
                    </div>
                    <div className="text-center">
                        <div className="w-12 h-12 bg-[#6366F1] text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-3">
                            3
                        </div>
                        <h5 className="font-semibold text-gray-900 mb-2">Delivery & Verification</h5>
                        <p className="text-gray-600 text-sm">Ensure quality and timely shipment</p>
                    </div>
                    <div className="text-center">
                        <div className="w-12 h-12 bg-[#6366F1] text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-3">
                            4
                        </div>
                        <h5 className="font-semibold text-gray-900 mb-2">Support</h5>
                        <p className="text-gray-600 text-sm">Provide assistance with product and warranty needs</p>
                    </div>
                </div>
            </div>

            
        </div>
    );
}