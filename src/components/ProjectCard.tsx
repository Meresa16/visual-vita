import { motion } from 'framer-motion';
import { Globe, Github } from 'lucide-react';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' as const }
  },
} as const;

export default function ProjectCard({ project }) {
  return (
    <motion.div 
      variants={cardVariants}
      className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-1 transition-transform duration-300"
    >
      <img src={project.imageUrl} alt={project.title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
        <p className="text-gray-600 mb-4">{project.description}</p>
        <div className="flex justify-between items-center">
          <div className="flex space-x-4">
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:text-indigo-800 transition-colors flex items-center">
              <Globe size={20} className="mr-1" /> Live Demo
            </a>
            <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-700 transition-colors flex items-center">
              <Github size={20} className="mr-1" /> Source
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}