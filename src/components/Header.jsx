import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaPhoneAlt, FaEnvelope, FaHome, FaServicestack, FaSuitcase, FaMapMarkedAlt, FaInfoCircle, FaBars, FaTimes } from "react-icons/fa";


const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-gray text-black py-2 px-4">
        <div className="container mx-auto flex flex-col sm:flex-row sm:justify-between sm:items-center text-sm">
          <div className=" absolute top-2 right-9 flex items-center space-x-6 mb-2 md:mb-0">
            <div className="flex items-center justify-center sm:justify-start">
              <FaPhoneAlt className="text-green-500 mr-2" />
              <span>+91 9437622269</span>
            </div>
            <div className="flex items-center justify-center sm:justify-start">
              <FaEnvelope className="text-blue-500 mr-2" />
              <span>utkalyatra@gmail.com</span>
            </div>
          </div>

        </div>
      </div>

      {/* Main navigation */}
      <div className="container mx-auto py-4 px-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-2xl font-bold text-dark">
            <span className="text-primary">UTKAL</span>&nbsp;YATRA
            <h5 className="text-sm">Recognized by Ministry of Tourism, Govt of India</h5>
          </Link>

          {/* Desktop navigation */}

          <nav className="hidden md:flex space-x-8">
            <Link to="/" className="flex items-center text-dark hover:text-primary font-medium transition">
              <FaHome className="mr-2" /> Home
            </Link>
            <Link to="/services" className="flex items-center text-dark hover:text-primary font-medium transition">
              <FaServicestack className="mr-2" /> Services
            </Link>
            <Link to="/packages" className="flex items-center text-dark hover:text-primary font-medium transition">
              <FaSuitcase className="mr-2" /> Packages
            </Link>
            <Link to="/destinations" className="flex items-center text-dark hover:text-primary font-medium transition">
              <FaMapMarkedAlt className="mr-2" /> Destinations
            </Link>
            <Link to="/about" className="flex items-center text-dark hover:text-primary font-medium transition">
              <FaInfoCircle className="mr-2" /> About Us
            </Link>
            <Link to="/contact" className="flex items-center text-dark hover:text-primary font-medium transition">
              <FaEnvelope className="mr-2" /> Contact
            </Link>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes className="text-black text-3xl" /> : <FaBars className="text-gray-800 text-2xl" />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="absolute top-14 right-0 w-30 h-70 bg-white shadow-lg rounded-md p-4 md:hidden">
            <div className="flex justify-end mb-4">
              <FaTimes
                className="text-red-600 text-2xl cursor-pointer"
                onClick={() => setIsOpen(false)}
              />
            </div>
            <nav className="flex flex-col space-y-4 text-gray-700 font-medium">
              <Link to="/" onClick={() => setIsOpen(false)} className='flex items-center gap-3'>
                <FaHome className="text-blue-600" />Home</Link>

              <Link to="/services" onClick={() => setIsOpen(false)} className='flex items-center gap-3' >
                <FaServicestack className="text-blue-600" />Services</Link>

              <Link to="/packages" onClick={() => setIsOpen(false)} className='flex item-center gap-3' >
                <FaSuitcase className="text-blue-600" />Packages</Link>


              <Link to="/about" onClick={() => setIsOpen(false)} className='flex items-center gap-3'>
                <FaInfoCircle className="text-blue-600" />About Us</Link>

              <Link to="/contact" onClick={() => setIsOpen(false)} className='flex items-center gap-3'>
                <FaEnvelope className="text-blue-600" />Contact</Link>
            </nav>
          </div>
        )}

      </div>
    </header>
  );
};

export default Header;