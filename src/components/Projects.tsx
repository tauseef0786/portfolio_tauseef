import React from 'react';
import { ExternalLink, Github as GitHub } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Secure File Storage Using Hybrid Cryptography",
      description: "Developed a secure file storage system using hybrid cryptography, implementing AES, DES, and RC6 algorithms. Features include file encryption/decryption, secure sharing, and access control.",
      image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg",
      technologies: ["Java", "Spring Boot", "MySQL", "React.js", "Cryptography"],
      liveLink: "#",
      githubLink: "#",
      featured: true
    },
    {
      title: "Smart Agriculture System",
      description: "IoT-based smart agriculture system using machine learning for crop prediction and monitoring. Includes sensor data analysis, weather integration, and mobile app for farmers.",
      image: "https://images.pexels.com/photos/440731/pexels-photo-440731.jpeg",
      technologies: ["Python", "Django", "TensorFlow", "IoT", "React Native"],
      liveLink: "#",
      githubLink: "#",
      featured: true
    },
    {
      title: "Automated Attendance System",
      description: "Face recognition-based attendance system with real-time processing. Features include automated marking, report generation, and admin dashboard.",
      image: "https://images.pexels.com/photos/3861958/pexels-photo-3861958.jpeg",
      technologies: ["Python", "OpenCV", "Flask", "MongoDB", "React.js"],
      liveLink: "#",
      githubLink: "#",
      featured: false
    },
    {
      title: "Online Examination Portal",
      description: "Web-based examination system with automatic evaluation, result analysis, and anti-cheating measures.",
      image: "https://images.pexels.com/photos/4219101/pexels-photo-4219101.jpeg",
      technologies: ["Node.js", "Express", "MongoDB", "React.js", "Socket.io"],
      liveLink: "#",
      githubLink: "#",
      featured: false
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <section id="projects" className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-200 mb-4">Projects</h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto mb-6"></div>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Here are some of the significant projects I've worked on, showcasing my technical skills and problem-solving abilities.
          </p>
        </div>
        
        {/* Featured Projects */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-8 text-center">Featured Projects</h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-lg dark:shadow-black/50 transition-transform hover:scale-105">
                <div className="h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-2">{project.title}</h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>
                  
                  <div className="mb-4 flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex} 
                        className="px-3 py-1 bg-indigo-100 dark:bg-indigo-700 text-indigo-600 dark:text-indigo-300 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex space-x-4">
                    <a 
                      href={project.liveLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors"
                    >
                      {/* live demo link  */}
                      <ExternalLink size={16} className="mr-1" />
                      Live Demo
                    </a>
                    <a 
                      href={project.githubLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors"
                    >
                      <GitHub size={16} className="mr-1" />
                      Source Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Other Projects */}
        <div>
          <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200 mb-8 text-center">Other Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <div key={index} className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md dark:shadow-black/30 hover:shadow-lg dark:hover:shadow-black/60 transition-shadow">
                <div className="h-48 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <h4 className="text-lg font-bold text-gray-800 dark:text-gray-100 mb-2">{project.title}</h4>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">{project.description}</p>
                  
                  <div className="mb-4 flex flex-wrap gap-1">
                    {project.technologies.map((tech, techIndex) => (
                      <span 
                        key={techIndex} 
                        className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex space-x-4">
                    <a 
                      href={project.liveLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-300 transition-colors text-sm"
                    >
                      {/* live link  */}
                      <ExternalLink size={14} className="mr-1" />
                      Live Demo
                    </a>
                    <a 
                      href={project.githubLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center text-gray-700 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors text-sm"
                    >
                      <GitHub size={14} className="mr-1" />
                      Source Code
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
