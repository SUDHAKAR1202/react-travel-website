import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import "./ContactUs.css";

const ContactUs = () => {
  const address =
    "Plot no :- 17/3034 Kaibalya Vihar lane 2 Chandrasekharpur, Bhubaneswar Odisha 751016";

  const openMap = () => {
    const encoded = encodeURIComponent(address);
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encoded}`,
      "_blank"
    );
  };

  return (
    <div className="w-full px-6 md:px-16 lg:px-32 py-12">
   
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
       
        <div className="space-y-8">
          
          <div className="flex items-start space-x-4">
            <div className="bg-orange-500 text-white p-4 rounded-full">
              <FaMapMarkerAlt />
            </div>
            <div>
              <h3 className="font-bold text-lg">Registered Office :</h3>
              <p className="text-gray-700">
                Plot no :- 17/3034 Kaibalya Vihar lane 2 Chandrasekharpur, Bhubaneswar Odisha 751016
              </p>
            </div>
          </div>

          {/* Phone */}
          <div className="flex items-start space-x-4">
            <div className="bg-orange-500 text-white p-4 rounded-full">
              <FaPhoneAlt />
            </div>
            <div>
              <h3 className="font-bold text-lg">Phone</h3>
              <p className="text-gray-700">+91 9437622269</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-start space-x-4">
            <div className="bg-orange-500 text-white p-4 rounded-full">
              <FaEnvelope />
            </div>
            <div>
              <h3 className="font-bold text-lg">Email</h3>
              <p className="text-gray-700">utkalyatra@gmail.com</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE - Contact Form */}
        <div>
          <h2 className="text-2xl font-bold mb-6">Send Us A Message</h2>
          <form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your name"
                className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                type="email"
                placeholder="Your email"
                className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <input
              type="tel"
              placeholder="Your Phone"
              className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Start writing your message here"
              rows="5"
              className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            ></textarea>
            <button
              type="submit"
              className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-gray-600 transition"
            >
              Send message
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Section - Full Width Map */}
      <div className="w-full mt-12">
        <h3 className="text-xl font-bold mb-4">Find Us on Map</h3>
        <div className="map-box cursor-pointer" onClick={openMap}>
          <img
            src="odisha map.png"
            alt="Odisha Office Map"
            className="w-full rounded-lg shadow"
          />
          <p className="map-note text-gray-500 text-center mt-2">
            Click the map to open in Google Maps
          </p>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
