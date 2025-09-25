import { motion } from 'framer-motion';

const ServiceCard = ({ icon, title, description }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md overflow-hidden p-6 hover:shadow-xl transition-shadow"
      whileHover={{ y: -5 }}
    >
      <div className="text-primary text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-bold text-dark mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
      <button className="mt-4 text-primary font-semibold flex items-center">
        Learn more <span className="ml-2">→</span>
      </button>
    </motion.div>
  );
};

export default ServiceCard;