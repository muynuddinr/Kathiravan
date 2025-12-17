"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';

const AboutPage = () => {
  const [isVisible, setIsVisible] = useState(false);
  
  useEffect(() => {
    setIsVisible(true);
  }, []);

  const skills = [
    { name: "Web Development", level: 95 },
    { name: "UI/UX Design", level: 90 },
    { name: "Mobile Apps", level: 85 },
    { name: "Graphic Design", level: 80 },
    { name: "Database Management", level: 75 },
    { name: "Project Management", level: 85 }
  ];

  const experience = [
    {
      id: 1,
      position: "Senior Full Stack Developer",
      company: "TechCorp Inc.",
      period: "2020 - Present",
      description: "Leading development of enterprise web applications and mentoring junior developers."
    },
    {
      id: 2,
      position: "UI/UX Designer",
      company: "Creative Agency",
      period: "2018 - 2020",
      description: "Designed user interfaces for various clients and improved user experience metrics."
    },
    {
      id: 3,
      position: "Web Developer",
      company: "Digital Dynamics",
      period: "2016 - 2018",
      description: "Developed responsive websites and maintained client relationships."
    }
  ];

  const education = [
    {
      id: 1,
      degree: "Master of Computer Science",
      institution: "University of Technology",
      period: "2014 - 2016"
    },
    {
      id: 2,
      degree: "Bachelor of Software Engineering",
      institution: "State University",
      period: "2010 - 2014"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className={`text-4xl md:text-6xl font-black text-black mb-6 leading-tight transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              About <span className="relative">
                Me
                <span className="absolute bottom-0 left-0 w-full h-2 bg-black transform -skew-x-12"></span>
              </span>
            </h1>
            <p className={`text-lg md:text-xl text-gray-700 leading-relaxed transition-all duration-1000 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              Get to know more about me, my skills, experience, and what drives my passion for creating exceptional digital experiences.
            </p>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className={`transition-all duration-1000 delay-300 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}>
                <div className="relative">
                  <div className="w-80 h-80 bg-gray-200 rounded-2xl mx-auto"></div>
                  <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-black rounded-xl"></div>
                  <div className="absolute -top-4 -left-4 w-16 h-16 bg-gray-300 rounded-xl"></div>
                </div>
              </div>
              
              <div className={`transition-all duration-1000 delay-400 ${
                isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}>
                <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
                  Hello, I'm <span className="text-2xl md:text-3xl font-black">Kathiravan</span>
                </h2>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  I'm a passionate designer and developer with over 8 years of experience creating beautiful, functional websites and applications. My journey in the digital world started with a curiosity about how things work on the internet, and it has evolved into a career focused on helping businesses grow and engage their audience through exceptional digital experiences.
                </p>
                <p className="text-gray-700 mb-8 leading-relaxed">
                  I believe in the power of clean design, efficient code, and user-centered approaches. Every project I undertake is an opportunity to solve problems creatively and deliver solutions that not only meet but exceed expectations.
                </p>
                
                <div className="flex flex-wrap gap-4">
                  <Link href="/contact" className="px-6 py-3 bg-black text-white font-bold rounded-lg transition-all duration-300 hover:bg-gray-800 hover:scale-105">
                    Get In Touch
                  </Link>
                  <Link href="/projects" className="px-6 py-3 border-2 border-black text-black font-bold rounded-lg transition-all duration-300 hover:bg-black hover:text-white hover:scale-105">
                    View My Work
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              My <span className="relative">
                Skills
                <span className="absolute bottom-0 left-0 w-full h-2 bg-black transform -skew-x-12"></span>
              </span>
            </h2>
            <p className="text-gray-700">
              Here are the skills I've developed over the years through various projects and experiences.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {skills.map((skill, index) => (
                <div 
                  key={index}
                  className={`transition-all duration-1000 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-black">{skill.name}</span>
                    <span className="text-sm text-gray-600">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3">
                    <div 
                      className="bg-black h-3 rounded-full transition-all duration-1000 ease-out"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              Work <span className="relative">
                Experience
                <span className="absolute bottom-0 left-0 w-full h-2 bg-black transform -skew-x-12"></span>
              </span>
            </h2>
            <p className="text-gray-700">
              My professional journey and the roles I've held throughout my career.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gray-300"></div>
              
              {experience.map((exp, index) => (
                <div 
                  key={exp.id}
                  className={`relative mb-12 transition-all duration-1000 ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className={`flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}>
                    <div className="w-full md:w-5/12 mb-6 md:mb-0">
                      <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
                        <div className="text-sm text-gray-600 mb-2">{exp.period}</div>
                        <h3 className="text-xl font-bold text-black mb-2">{exp.position}</h3>
                        <p className="text-gray-700 font-medium mb-3">{exp.company}</p>
                        <p className="text-gray-600">{exp.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex justify-center md:w-2/12">
                      <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                        <div className="w-4 h-4 bg-white rounded-full"></div>
                      </div>
                    </div>
                    
                    <div className="w-full md:w-5/12 hidden md:block"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-black mb-6">
              <span className="relative">
                Education
                <span className="absolute bottom-0 left-0 w-full h-2 bg-black transform -skew-x-12"></span>
              </span>
            </h2>
            <p className="text-gray-700">
              My academic background and qualifications.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {education.map((edu, index) => (
                <div 
                  key={edu.id}
                  className={`bg-gray-50 p-8 rounded-xl border border-gray-200 transition-all duration-1000 hover:shadow-md ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="text-sm text-gray-600 mb-3">{edu.period}</div>
                  <h3 className="text-xl font-bold text-black mb-2">{edu.degree}</h3>
                  <p className="text-gray-700 font-medium">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Let's Work Together
            </h2>
            <p className="text-gray-300 mb-8 text-lg">
              I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!
            </p>
            <Link href="/contact" className="inline-block px-8 py-4 bg-white text-black font-bold rounded-lg transition-all duration-300 hover:bg-gray-200 hover:scale-105 text-lg">
              Contact Me
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutPage;