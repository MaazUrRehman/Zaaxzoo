import { useState, useEffect } from 'react';

const CategoriesCarousel = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const categories = [
        {
            name: 'Ericson',
            count: 328,
            image: 'https://tse3.mm.bing.net/th/id/OIP.C16WfJFCGFLwquAlG-8CDwHaEe?pid=Api&P=0&h=220',
            productRange: 'Single-mode, Multi-mode, Armored, Indoor/Outdoor',
            applications: 'Telecommunications, Data Centers, LAN Networks',
            features: 'High bandwidth, Low attenuation, Durability',
            certifications: 'ISO 9001, RoHS, UL Certified',
            deliveryTime: '7–14 days'
        },
        {
            name: 'Nokia',
            count: 287,
            image: 'https://tse4.mm.bing.net/th/id/OIP.5hnb10ekEhpjw6VF63dBgwHaDo?pid=Api&P=0&h=220',
            productRange: 'Managed, Unmanaged, PoE, Industrial',
            applications: 'Enterprise Networks, Data Centers, Industrial Automation',
            features: 'Gigabit Ethernet, VLAN Support, Energy Efficient',
            certifications: 'CE, FCC, IEEE 802.3 Compliant',
            deliveryTime: '5–10 days'
        },
        {
            name: 'Huawei',
            count: 265,
            image: 'https://tse4.mm.bing.net/th/id/OIP.8jivEKInbAXqL94LwyD8twHaC3?pid=Api&P=0&h=220',
            productRange: 'Wi-Fi 6, Mesh Systems, Business Grade',
            applications: 'Home Networking, Office Networks, Public Hotspots',
            features: 'Dual-band, MU-MIMO, Parental Controls',
            certifications: 'Wi-Fi Certified, FCC, CE',
            deliveryTime: '3–7 days'
        },
        {
            name: 'Cisco',
            count: 243,
            image: 'https://tse1.mm.bing.net/th/id/OIP.i6_-0iPdLXr3NREJUfbZXQHaGD?pid=Api&P=0&h=220',
            productRange: 'Omnidirectional, Directional, Panel, Yagi',
            applications: 'Cellular Networks, Wireless Communication, Broadcasting',
            features: 'Weatherproof, High Gain, Easy Installation',
            certifications: 'IP67, RoHS, REACH Compliant',
            deliveryTime: '10–15 days'
        },
        {
            name: 'ZTE',
            count: 219,
            image: 'https://tse1.mm.bing.net/th/id/OIP.aYhnk3fkbfkAYYk92P_ExQHaDw?pid=Api&P=0&h=220',
            productRange: 'Servers, Storage Systems, Racks, Cooling',
            applications: 'Cloud Computing, Enterprise IT, Web Hosting',
            features: 'High Availability, Scalable, Energy Efficient',
            certifications: 'Tier Certified, ISO 27001, UL Listed',
            deliveryTime: '15–20 days'
        },
        {
            name: 'Marconi',
            count: 198,
            image: 'https://tse3.mm.bing.net/th/id/OIP.rg1TY-Zpazdv3QJpiOvmNwHaEm?pid=Api&P=0&h=220',
            productRange: 'Firewalls, VPN Gateways, Security Appliances',
            applications: 'Enterprise Security, Government, Financial Institutions',
            features: 'Deep Packet Inspection, Threat Prevention, Central Management',
            certifications: 'Common Criteria, FIPS 140-2, ICSA Labs',
            deliveryTime: '7–12 days'
        },
        {
            name: 'Fiber Home',
            count: 103,
            image: 'https://tse3.mm.bing.net/th/id/OIP.6Bx6FymtLMgXom7D6oc8zgAAAA?pid=Api&P=0&h=220',
            productRange: 'Small Cells, Massive MIMO, Core Network',
            applications: 'Mobile Operators, Smart Cities, Industrial IoT',
            features: 'High Speed, Low Latency, Network Slicing',
            certifications: '3GPP Compliant, GCF Certified, PTCRB',
            deliveryTime: '20–30 days'
        }
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev === categories.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev === 0 ? categories.length - 1 : prev - 1));
    };

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    // Auto-slide effect
    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 3000); // Change slide every 3 seconds

        // Clear interval on component unmount
        return () => clearInterval(interval);
    }, [currentSlide]); // Re-run effect when currentSlide changes

    return (
        <div className="bg-gray-50 rounded-2xl shadow-lg overflow-hidden">
            <div className="relative">
                {/* Carousel Container */}
                <div className="carousel-container overflow-hidden">
                    <div 
                        className="carousel-track flex transition-transform duration-300 ease-in-out"
                        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                    >
                        {categories.map((category, index) => (
                            <div key={category.name} className="carousel-slide min-w-full">
                                <div className="grid md:grid-cols-2">
                                    <img
                                        src={category.image || "/images/default-category.jpg"}
                                        alt={category.name}
                                        className="w-full h-64 md:h-full object-cover"
                                    />
                                    <div className="p-6 space-y-3 text-sm text-gray-700">
                                        <div className="flex justify-between items-start mb-3">
                                            <h2 className="text-2xl font-bold text-gray-900">{category.name}</h2>
                                            <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                                                {category.count} Products
                                            </span>
                                        </div>
                                        <p><strong>Product Range:</strong> {category.productRange}</p>
                                        <p><strong>Applications:</strong> {category.applications}</p>
                                        <p><strong>Features:</strong> {category.features}</p>
                                        <p><strong>Certifications:</strong> {category.certifications}</p>
                                        <p><strong>Delivery Time:</strong> {category.deliveryTime}</p>
                                        <button className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium">
                                            View {category.count} Products
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Carousel Navigation */}
                <button 
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all z-10"
                    onClick={prevSlide}
                >
                    <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                </button>
                <button 
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white p-2 rounded-full shadow-lg transition-all z-10"
                    onClick={nextSlide}
                >
                    <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                </button>

                {/* Carousel Indicators */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2 z-10">
                    {categories.map((_, index) => (
                        <button
                            key={index}
                            className={`w-3 h-3 rounded-full transition-all ${
                                index === currentSlide ? 'bg-blue-600' : 'bg-gray-300 hover:bg-gray-400'
                            }`}
                            onClick={() => goToSlide(index)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default CategoriesCarousel;