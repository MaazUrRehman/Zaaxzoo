export default function History() {
    const milestones = [
        {
            title: "Foundation & Vision",
            description: "ZaaxZoo was established with a clear goal: to set new standards in the IT, networking, and telecom industry through reliability, innovation, and exceptional customer service.",
            achievement: "Built a highly skilled Team"
        },
        {
            title: "Global Expansion",
            description: "Leveraging our combined industry experience, we serve clients across multiple continents and establish partnerships with world-leading technology brands.",
            achievement: "Established strong international collaborations"
        },
        {
            title: "Reliable IT & Telecom Solutions",
            description: "We empower businesses with trusted IT and telecom hardware, backed by expert advice and responsive support.",
            achievement: "Consistently delivered quality solutions that meet client needs"
        },
        {
            title: "Industry Recognition",
            description: "Through consistent quality and reliability, we became a trusted and respectable partner for major IT, telecom, and networking clients.",
            achievement: "Acknowledged for excellence in service reliability and client trust"
        },
        {
            title: "Expanding Trusted Solutions",
            description: "We deliver a broad portfolio of IT and telecom hardware, ensuring businesses get reliable and scalable solutions.",
            achievement: "Consistently expanded product range to meet evolving client requirements"
        }
        
    ];

    return (
        <div className="text-gray-700 space-y-8">
            {/* Header Section */}
            <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Our Journey of Excellence</h3>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                    Combined experience of over 10 years, our team has been at the forefront of IT, networking, and telecom hardware solutions, empowering businesses with reliable equipment from world-leading brands.
                </p>
            </div>

            {/* Mission & Vision */}
            <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg border border-gray-100">
                    <div className="text-4xl mb-4">🎯</div>
                    <h4 className="text-xl font-bold text-gray-900 mb-3">Our Mission</h4>
                    <p className="text-gray-600 leading-relaxed">
                        To accelerate digital transformation by providing cutting-edge IT and telecom hardware solutions that are reliable, scalable, and backed by exceptional support.
                    </p>
                </div>
                <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-6 shadow-lg border border-indigo-100">
                    <div className="text-4xl mb-4">🚀</div>
                    <h4 className="text-xl font-bold text-gray-900 mb-3">Our Vision</h4>
                    <p className="text-gray-600 leading-relaxed">
                        To revolutionize the IT, networking, and telecom industry by setting new standards for reliability, customer service, and technological excellence that others aspire to follow.
                    </p>
                </div>
            </div>

            {/* Timeline */}
            <div className="relative">
                {/* Timeline line */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#6366F1] to-blue-400 rounded-full"></div>
                
                {/* Milestones */}
                <div className="space-y-12">
                    {milestones.map((milestone, index) => (
                        <div 
                            key={index} 
                            className={`relative flex flex-col md:flex-row items-center ${
                                index % 2 === 0 ? 'md:flex-row-reverse' : ''
                            }`}
                        >
                            {/* Year Marker */}
                            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-[#6366F1] rounded-full border-4 border-white shadow-lg z-10"></div>
                            
                            {/* Content */}
                            <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'} ml-12 md:ml-0`}>
                                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-xl transition-all duration-300">
                                    <h4 className="text-lg font-bold text-gray-900 mb-3">{milestone.title}</h4>
                                    <p className="text-gray-600 mb-4 leading-relaxed">
                                        {milestone.description}
                                    </p>
                                    <div className="bg-gray-50 rounded-lg p-3 border-l-4 border-[#6366F1]">
                                        <span className="text-sm font-semibold text-gray-700">
                                            Key Achievement: {milestone.achievement}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Closing Statement */}
            <div className="text-center bg-gradient-to-r from-indigo-50 to-white rounded-2xl p-8 border border-indigo-100">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Continuing Our Legacy</h4>
                <p className="text-gray-600 leading-relaxed max-w-3xl mx-auto">
                    Our journey is driven by innovation, customer satisfaction, and reliable partnerships. With a combined experience of over 10 years, we remain committed to empowering businesses worldwide with cutting-edge IT, networking, and telecom solutions.
                </p>
            </div>
        </div>
    );
}