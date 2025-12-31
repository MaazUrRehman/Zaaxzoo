export default function OurTeam() {
    const teamMembers = [
        {
            id: 1,
            name: "Sarah Johnson",
            position: "Chief Executive Officer",
            department: "Executive Management",
            description: "15+ years in telecom industry leadership"
        },
        {
            id: 2,
            name: "Michael Chen",
            position: "Technical Director",
            department: "Research & Development",
            description: "Expert in network infrastructure and innovation"
        },
        {
            id: 3,
            name: "Elena Rodriguez",
            position: "Head of Operations",
            department: "Operations & Logistics",
            description: "Specialized in global supply chain management"
        },
        {
            id: 4,
            name: "David Kim",
            position: "Senior Network Engineer",
            department: "Technical Services",
            description: "Certified in multiple telecom technologies"
        },
        {
            id: 5,
            name: "Priya Patel",
            position: "Sales Manager",
            department: "Business Development",
            description: "Building strong client relationships worldwide"
        },
        {
            id: 6,
            name: "James Wilson",
            position: "Quality Assurance Lead",
            department: "Quality Control",
            description: "Ensuring highest product standards"
        },
        {
            id: 7,
            name: "Lisa Wang",
            position: "Procurement Specialist",
            department: "Supply Chain",
            description: "Sourcing premium telecom components"
        },
        {
            id: 8,
            name: "Robert Taylor",
            position: "Field Service Engineer",
            department: "Technical Support",
            description: "On-site installation and maintenance expert"
        },
        {
            id: 9,
            name: "Maria Gonzalez",
            position: "Customer Success Manager",
            department: "Client Services",
            description: "Dedicated to client satisfaction and support"
        }
    ];

    return (
        <div className="text-gray-700 space-y-6">
            <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h3>
                <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                    Our experienced engineers and business professionals are the backbone of Zaaxzoo's success. 
                    Every department — from logistics to R&D — is committed to delivering the highest quality service.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {teamMembers.map((member) => (
                    <div 
                        key={member.id} 
                        className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-[#6366F1] overflow-hidden group"
                    >
                        <div className="p-6">
                            <h4 className="text-xl font-bold text-gray-900 group-hover:text-[#6366F1] transition-colors duration-300 mb-2">
                                {member.name}
                            </h4>
                            <p className="text-[#6366F1] font-semibold text-sm mb-1">
                                {member.position}
                            </p>
                            <p className="text-gray-500 text-sm mb-3">
                                {member.department}
                            </p>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {member.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Team Stats Section */}
            <div className="bg-gradient-to-r from-gray-50 to-white rounded-2xl shadow-lg p-8 mt-12 border border-gray-200">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                    <div>
                        <div className="text-3xl font-bold text-[#6366F1] mb-2">{teamMembers.length}+</div>
                        <div className="text-gray-600 text-sm">Team Members</div>
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-[#6366F1] mb-2">50+</div>
                        <div className="text-gray-600 text-sm">Years Combined Experience</div>
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-[#6366F1] mb-2">6</div>
                        <div className="text-gray-600 text-sm">Departments</div>
                    </div>
                    <div>
                        <div className="text-3xl font-bold text-[#6366F1] mb-2">15+</div>
                        <div className="text-gray-600 text-sm">Technical Certifications</div>
                    </div>
                </div>
            </div>

        </div>
    );
}