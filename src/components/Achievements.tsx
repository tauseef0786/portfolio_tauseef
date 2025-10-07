import React from 'react';
import { Award, BookOpen, Code, Trophy } from 'lucide-react';

const Achievements = () => {
  const achievements = [
    {
      title: "Smart India Hackathon Winner",
      organization: "Ministry of Education",
      description: "Won first prize in Smart India Hackathon 2022 for developing an innovative solution for secure file storage using hybrid cryptography.",
      icon: <Trophy className="w-10 h-10 text-yellow-500" />,
      year: "2022",
      image: "https://images.pexels.com/photos/3184435/pexels-photo-3184435.jpeg"
    },
    {
      title: "AWS Certified Solutions Architect",
      organization: "Amazon Web Services",
      description: "Earned AWS Solutions Architect Associate certification, demonstrating expertise in designing distributed systems on AWS.",
      icon: <Award className="w-10 h-10 text-blue-500" />,
      year: "2023",
      image: "https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg"
    },
    {
      title: "Research Paper Publication",
      organization: "International Journal of Engineering Research",
      description: "Published research paper on 'Secure File Storage Using Hybrid Cryptography' in IJER with impact factor 7.36.",
      icon: <BookOpen className="w-10 h-10 text-indigo-500" />,
      year: "2023",
      image: "https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg"
    },
    {
      title: "Coding Competition Winner",
      organization: "TechGig Code Gladiators",
      description: "Secured first position in national level coding competition among 1000+ participants.",
      icon: <Code className="w-10 h-10 text-green-500" />,
      year: "2022",
      image: "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg"
    }
  ];

  return (
    <section id="achievements" className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-gray-100 mb-4">Achievements</h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto mb-6"></div>
          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Key milestones and recognition from my academic and professional journey.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {achievements.map((achievement, index) => (
            <div key={index} className="bg-gray-50 dark:bg-gray-800 rounded-lg overflow-hidden shadow-md dark:shadow-black/50 hover:shadow-lg transition-shadow duration-300">
              <div className="h-48 relative">
                <img 
                  src={achievement.image}
                  alt={achievement.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40"></div>
                <div className="absolute top-4 left-4 bg-white dark:bg-gray-900 p-3 rounded-full shadow-md dark:shadow-black/70">
                  {achievement.icon}
                </div>
              </div>
              <div className="p-6">
                <div className="mb-4">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100">{achievement.title}</h3>
                  <p className="text-indigo-600 dark:text-indigo-400 font-medium">{achievement.organization}</p>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">{achievement.year}</p>
                </div>
                <p className="text-gray-600 dark:text-gray-300">{achievement.description}</p>
              </div>
            </div>
          ))}
        </div>
        
        {/* Additional Achievements Stats added */}
        <div className="mt-16">
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-8 shadow-md dark:shadow-black/50 transition-colors duration-300">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">10+</div>
                <p className="text-gray-700 dark:text-gray-300 font-medium">Projects Completed</p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">15+</div>
                <p className="text-gray-700 dark:text-gray-300 font-medium">Certifications</p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">5+</div>
                <p className="text-gray-700 dark:text-gray-300 font-medium">Awards Won</p>
              </div>
              
              <div className="text-center">
                <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">2+</div>
                <p className="text-gray-700 dark:text-gray-300 font-medium">Years Experience</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
