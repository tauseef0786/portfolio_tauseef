import React from 'react';
import { motion } from 'framer-motion';

const Education = () => {
  const educationData = [
    {
      degree: "Full Stack Web Development (MERN Stack)",
      institution: "Masai School",
      location: "Bengaluru, Karnataka",
      duration: "May 2024 - Present",
      description: "An intensive, full-time program focused on mastering frontend and backend web development using the MERN stack.",
      achievements: [
        "Built multiple full-stack projects",
        "Mastered JavaScript, React, Node.js, Express.js, and MongoDB",
        "Hands-on experience with Git, Firebase, and deployment tools"
      ]
    },
    {
      degree: "Diploma in Electrical Engineering",
      institution: "Silli Polytechnic",
      location: "Silli, Jharkhand",
      duration: "Dec 2020 - May 2023",
      description: "Focused on core electrical subjects including circuits, machines, and power systems, laying a strong technical foundation.",
      achievements: [
        "Studied Electrical Circuits, Power Systems, and Machines",
        "Developed strong analytical and problem-solving skills"
      ]
    }
  ];

  return (
    <section id="education" className="py-20 bg-gray-50 dark:bg-gray-900 dark:text-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-4">Education</h2>
          <div className="w-20 h-1 bg-indigo-600 mx-auto"></div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-indigo-200 dark:bg-indigo-500"></div>

            {educationData.map((item, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={index}
                  className={`mb-12 relative flex flex-col md:flex-row items-start md:items-center ${
                    isLeft ? 'md:flex-row-reverse md:text-left' : 'md:text-right'
                  }`}
                >
                  <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 rounded-full bg-indigo-600 border-4 border-white z-10 dark:border-gray-900"></div>

                  <motion.div
                    initial={{ x: isLeft ? -100 : 100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className={`md:w-1/2 p-6`}
                  >
                    <div className="inline-block px-3 py-1 text-sm font-semibold text-indigo-600 bg-indigo-100 dark:bg-indigo-700 dark:text-white rounded-full mb-2">
                      {item.duration}
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 dark:text-white">{item.degree}</h3>
                  </motion.div>

                  <motion.div
                    initial={{ x: isLeft ? 100 : -100, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="md:w-1/2 p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md"
                  >
                    <h4 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {item.institution}, {item.location}
                    </h4>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">{item.description}</p>

                    <div className="mt-4">
                      <h5 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Achievements:</h5>
                      <ul className="list-disc pl-5">
                        {item.achievements.map((ach, i) => (
                          <li key={i} className="text-gray-600 dark:text-gray-400 text-sm">{ach}</li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
