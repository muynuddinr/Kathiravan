"use client";
import { useState } from 'react';

const ProjectsSection = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  
  const projects = [
    {
      id: 1,
      title: "E-commerce Platform",
      description: "A modern online shopping experience with seamless checkout and inventory management.",
      category: "web",
      image: "/project1.jpg",
      tags: ["React", "Node.js", "MongoDB"]
    },
    {
      id: 2,
      title: "Mobile Banking App",
      description: "Secure and intuitive banking application with biometric authentication and real-time transactions.",
      category: "mobile",
      image: "/project2.jpg",
      tags: ["React Native", "Firebase", "Redux"]
    },
    {
      id: 3,
      title: "Corporate Dashboard",
      description: "Analytics dashboard for business intelligence with real-time data visualization.",
      category: "web",
      image: "/project3.jpg",
      tags: ["Vue.js", "D3.js", "Express"]
    },
    {
      id: 4,
      title: "Fitness Tracker",
      description: "Health and fitness application with workout planning and progress tracking.",
      category: "mobile",
      image: "/project4.jpg",
      tags: ["Flutter", "Dart", "SQLite"]
    },
    {
      id: 5,
      title: "Portfolio Website",
      description: "Personal portfolio website with modern animations and responsive design.",
      category: "web",
      image: "/project5.jpg",
      tags: ["Next.js", "Tailwind CSS", "Framer Motion"]
    },
    {
      id: 6,
      title: "Task Management Tool",
      description: "Collaborative project management tool with team communication features.",
      category: "web",
      image: "/project6.jpg",
      tags: ["Angular", "TypeScript", "PostgreSQL"]
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Featured <span className="relative">
              Projects
              <span className="absolute bottom-0 left-0 w-full h-2 bg-black transform -skew-x-12"></span>
            </span>
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            Explore my latest work spanning web development, mobile applications, and digital solutions.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {['all', 'web', 'mobile'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                activeFilter === filter
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }`}
            >
              {filter.charAt(0).toUpperCase() + filter.slice(1)}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProjects.map((project) => (
            <div 
              key={project.id}
              className="group relative overflow-hidden rounded-xl shadow-lg transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
            >
              {/* Project Image */}
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                  <span className="text-black font-bold text-xl">Project Image</span>
                </div>
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-500 flex items-center justify-center">
                  <button className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 bg-white text-black px-6 py-3 rounded-full font-medium">
                    View Details
                  </button>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6 bg-white">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-black">{project.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    project.category === 'web' ? 'bg-gray-200 text-gray-800' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {project.category}
                  </span>
                </div>
                
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, index) => (
                    <span 
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex justify-between items-center">
                  <button className="text-black font-medium hover:text-gray-700 transition-colors duration-300 flex items-center">
                    View Project
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </button>
                  
                  <div className="flex space-x-3">
                    <button className="text-gray-500 hover:text-black transition-colors duration-300">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                    <button className="text-gray-500 hover:text-black transition-colors duration-300">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-20">
          <button className="px-8 py-4 border-2 border-black text-black font-bold rounded-lg transition-all duration-300 hover:bg-black hover:text-white hover:scale-105 text-lg">
            View All Projects
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;