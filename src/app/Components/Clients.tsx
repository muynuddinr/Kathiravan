"use client";
import { useState, useEffect } from 'react';

const ClientsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const clients = [
    { id: 1, name: "TechCorp Inc.", industry: "Technology" },
    { id: 2, name: "Creative Agency", industry: "Design" },
    { id: 3, name: "StartupXYZ", industry: "Startup" },
    { id: 4, name: "E-commerce Plus", industry: "Retail" },
    { id: 5, name: "HealthTech Solutions", industry: "Healthcare" },
    { id: 6, name: "FinanceFlow", industry: "Fintech" },
    { id: 7, name: "Global Innovations", industry: "Consulting" },
    { id: 8, name: "Digital Dynamics", industry: "Marketing" },
    { id: 9, name: "Future Systems", industry: "Software" },
    { id: 10, name: "Apex Solutions", industry: "Enterprise" },
    { id: 11, name: "Nexus Technologies", industry: "Cloud Services" },
    { id: 12, name: "Vertex Partners", industry: "Investment" }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMwMDAiPjxwYXRoIGQ9Ik0zNiAzNGMwLTIuMjA5MTM5IDEuNzkwODYxLTQgNC00czQgMS43OTA4NjEgNCA0YzAgMi4yMDkxMzktMS43OTA4NjEgNC00IDQtMi4yMDkxMzkgMC00LTEuNzkwODYxLTQtNHptMCAwYzAtMi4yMDkxMzkgMS43OTA4NjEtNCA0LTRzNCAxLjc5MDg2MSA0IDRjMCAyLjIwOTEzOS0xLjc5MDg2MSA0LTQgNC00IDAtNC0xLjc5MDg2MS00LTR6Ii8+PC9nPjwvZz48L3N2Zz4=')]"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-black text-white text-xs font-bold rounded-full mb-6 tracking-wider uppercase">
            PARTNERS & CLIENTS
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-black mb-6 leading-tight">
            Trusted by Industry
            <span className="block">Leaders</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto">
            I've collaborated with forward-thinking companies to create exceptional digital experiences that drive results.
          </p>
        </div>

        {/* Horizontal Logo Cloud */}
        <div className="mb-24 overflow-hidden">
          <div className="flex space-x-8 animate-marquee whitespace-nowrap">
            {/* First set of logos */}
            {clients.map((client) => (
              <div 
                key={`first-${client.id}`}
                className="flex flex-col items-center justify-center p-6 bg-white border-2 border-gray-200 rounded-2xl flex-shrink-0 w-64 transition-all duration-300 hover:border-black hover:shadow-lg"
              >
                {/* Logo Placeholder */}
                <div className="w-24 h-24 bg-gray-100 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-3xl font-bold text-black">{client.name.charAt(0)}</span>
                </div>
                
                {/* Client Info */}
                <div className="text-center">
                  <h3 className="font-bold text-black text-base mb-1">{client.name}</h3>
                  <span className="text-xs text-gray-600 uppercase tracking-wider">{client.industry}</span>
                </div>
              </div>
            ))}
            
            {/* Duplicate set for seamless scrolling */}
            {clients.map((client) => (
              <div 
                key={`second-${client.id}`}
                className="flex flex-col items-center justify-center p-6 bg-white border-2 border-gray-200 rounded-2xl flex-shrink-0 w-64 transition-all duration-300 hover:border-black hover:shadow-lg"
              >
                {/* Logo Placeholder */}
                <div className="w-24 h-24 bg-gray-100 rounded-xl flex items-center justify-center mb-4">
                  <span className="text-3xl font-bold text-black">{client.name.charAt(0)}</span>
                </div>
                
                {/* Client Info */}
                <div className="text-center">
                  <h3 className="font-bold text-black text-base mb-1">{client.name}</h3>
                  <span className="text-xs text-gray-600 uppercase tracking-wider">{client.industry}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Section */}
        <div className="relative">
          {/* Background Decoration */}
          <div className="absolute -top-10 -left-10 w-32 h-32 border-4 border-gray-300 rounded-full opacity-20"></div>
          <div className="absolute -bottom-10 -right-10 w-24 h-24 border-4 border-gray-300 rounded-full opacity-20"></div>
          
          <div className="bg-gray-50 rounded-3xl p-8 md:p-12 relative">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "50+", label: "Happy Clients" },
                { value: "100+", label: "Projects" },
                { value: "15+", label: "Industries" },
                { value: "98%", label: "Satisfaction" }
              ].map((stat, index) => (
                <div key={index} className="group">
                  <div className="text-4xl md:text-6xl font-black text-black mb-2 transition-all duration-300 group-hover:scale-110">
                    {stat.value}
                  </div>
                  <div className="text-gray-600 text-sm uppercase tracking-wider font-semibold">
                    {stat.label}
                  </div>
                  <div className="mt-2 h-0.5 bg-black w-0 mx-auto transition-all duration-500 group-hover:w-8"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20">
          <p className="text-gray-700 mb-8 max-w-2xl mx-auto text-lg">
            Ready to join this list of industry leaders? Let's create something remarkable together.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-black text-white font-bold rounded-xl transition-all duration-300 hover:bg-gray-800 hover:scale-105 hover:shadow-xl text-lg">
              Start a Project
            </button>
            <button className="px-8 py-4 border-2 border-black text-black font-bold rounded-xl transition-all duration-300 hover:bg-black hover:text-white hover:scale-105 text-lg">
              View Case Studies
            </button>
          </div>
        </div>
      </div>

      {/* Custom Animation */}
      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default ClientsSection;