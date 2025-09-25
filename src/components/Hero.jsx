import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative bg-[url('https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80')] bg-cover bg-center h-[500px] flex items-center">
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      <div className="container mx-auto px-4 relative z-10 text-white">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Explore The World With Utkal Yatra Travels</h1>
          <p className="text-xl mb-8 max-w-2xl">Discover amazing destinations and create unforgettable memories with our expert travel services.</p>
          
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-4xl">
            <h3 className="text-dark text-xl font-bold mb-4">Find Your Perfect Trip</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-gray-700 mb-2">Destination</label>
                <input type="text" placeholder="Where to?" className="w-full p-3 border rounded-lg" />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Travel Date</label>
                <input type="date" className="w-full p-3 border rounded-lg" />
              </div>
              <div className="flex items-end">
                <button className="bg-primary hover:bg-orange-700 text-white font-bold py-3 px-6 rounded-lg w-full transition">
                  Search
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;