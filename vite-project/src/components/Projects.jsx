import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    { title: 'Servicebaseye - Logistics & Construction', description: 'Logistic services & Construction platform', image: 'https://source.unsplash.com/random/800x600?logistics,1' },
    { title: 'Servicebaseye - Studies & Consulting', description: 'Studies & Consulting services platform', image: 'https://source.unsplash.com/random/800x600?consulting,2' },
    { title: 'ProjectsPortal', description: 'A platform where companies and job experience meets universities and students', image: 'https://source.unsplash.com/random/800x600?education,3' },
  ];
  return (
    <section id="projects" className="py-20 bg-muted/20">
      <div className="container mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold text-center mb-12"
        >
          Projects
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="bg-card shadow-lg rounded-lg overflow-hidden card-hover"
            >
              <img src={project.image} alt={project.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <h3 className="font-bold text-xl">{project.title}</h3>
                <p className="mt-2 text-muted-foreground">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
