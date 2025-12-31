export default function Introduction() {
    return (
        <div className="text-gray-700 space-y-8">
            {/* Header Section */}
            <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Who We Are</h3>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                    Zaaxzoo has spent years helping businesses worldwide by sourcing reliable networking and telecom equipment, including major brands and hard-to-find products.
                </p>
            </div>

            
            {/* Core Values */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
                <h4 className="text-2xl font-bold text-gray-900 mb-6 text-center">Our Core Values</h4>
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="text-center">
                        <div className="text-4xl mb-3">⚡</div>
                        <h5 className="font-semibold text-gray-900 mb-2">Innovation</h5>
                        <p className="text-gray-600 text-sm">
                            Constantly evolving with cutting-edge technology and forward-thinking solutions
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl mb-3">🛡️</div>
                        <h5 className="font-semibold text-gray-900 mb-2">Reliability</h5>
                        <p className="text-gray-600 text-sm">
                            Delivering products that perform reliably and meet high-quality standards.
                        </p>
                    </div>
                    <div className="text-center">
                        <div className="text-4xl mb-3">🤝</div>
                        <h5 className="font-semibold text-gray-900 mb-2">Partnership</h5>
                        <p className="text-gray-600 text-sm">
                            Building lasting relationships through exceptional service and support
                        </p>
                    </div>
                </div>
            </div>

            {/* Company Overview with Image */}
            <div className="grid lg:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                    <h4 className="text-2xl font-bold text-gray-900">Years of Excellence</h4>
                    <p className="text-gray-600 leading-relaxed">
                        Zaaxzoo was founded with a vision to transform the IT and telecom industry and has quickly grown from a specialized equipment provider to a trusted sourcing partner, capable of delivering to clients in 40+ countries.
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                        Our modern approach and careful quality checks ensure every product meets high standards of performance and reliability. From enterprise networking to IT and telecom infrastructure, we provide solutions that power the digital world.
                    </p>
                </div>
                
                <div className="relative">
                    <img
                        src="https://tse3.mm.bing.net/th/id/OIP._bjxcOxL6UYvlBypAuf-FAHaEJ?pid=Api&P=0&h=220"
                        alt="Modern electronics manufacturing facility"
                        className="rounded-2xl shadow-xl w-full h-80 object-cover"
                    />
                    <div className="absolute bottom-4 left-4 bg-black bg-opacity-70 text-white px-4 py-2 rounded-lg">
                        <p className="text-sm">Our State-of-the-Art Production Facility</p>
                    </div>
                </div>
            </div>

            {/* Industry Leadership */}
            <div className="bg-gradient-to-r from-gray-900 to-black rounded-2xl shadow-xl p-8 text-white">
                <h4 className="text-2xl font-bold text-center mb-6">Industry Leadership</h4>
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-3">
                        <h5 className="font-semibold text-[#6366F1] text-lg">Global Reach</h5>
                        <p className="text-gray-300">
                            Serving telecommunications providers, enterprises, and government organizations 
                            across six continents with reliable hardware solutions.
                        </p>
                    </div>
                    <div className="space-y-3">
                        <h5 className="font-semibold text-[#6366F1] text-lg">Technical Expertise</h5>
                        <p className="text-gray-300">
                            Our team of certified engineers and technical specialists ensures optimal 
                            performance and seamless integration of all our solutions.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}