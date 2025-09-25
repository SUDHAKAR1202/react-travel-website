import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-dark text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <h3 className="text-white font-bold mb-4">Utkal Yatra Travels</h3>
            <p className="mb-4">Your trusted travel partner for memorable journeys across India and beyond.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-white"><FaFacebookF size={24} /></a>
              <a href="#" className="text-white"><FaTwitter size={24} /></a>
              <a href="#" className="text-white"><FaInstagram size={24} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-white hover:text-orange transition">Home</Link></li>
              <li><Link to="/services" className="text-white hover:text-gray-300">Services</Link></li>
              <li><Link to="/packages" className="text-white hover:text-gray-300">Packages</Link></li>
              <li><Link to="/destinations" className="text-white hover:text-gray-300">Destinations</Link></li>
              <li><Link to="/about" className="text-white hover:text-gray-300">About Us</Link></li>
              <li><Link to="/contact" className="text-white hover:text-gray-300">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Contact Us</h3>
            <div className="space-y-3">
              <div>
                <p className="font-semibold">Head Office:</p>
                <p>Ruvantex Solutions Private Limited Bhubaneswar Odisha 751016</p>
              </div>
              <div>
                <p>Phone: +91 9437622269</p>

              </div>
              <div>
                <p>Email: utkalyatra@gmail.com</p>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Newsletter</h3>
            <p className="mb-4">Subscribe for travel deals and updates</p>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 w-full rounded-l-lg text-dark"
              />
              <button className="bg-primary hover:bg-orange-700 px-4 py-2 rounded-r-lg">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p>&copy; {new Date().getFullYear()} Utkal Yatra Travels. All rights reserved.</p>
          <p className="text-sm mt-2">Recognized by Ministry of Tourism, Govt. of India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;