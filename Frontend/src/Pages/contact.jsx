// src/components/ContactUs.jsx
import React from 'react';
import { FaHome, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

const ContactUs = () => {
  return (
    <div className="min-h-screen bg-gray-800">
      {/* Hero Section with Animated Gradient Background */}
     <div className="relative h-[400px] flex items-center justify-center text-center px-4 overflow-hidden
  bg-gradient-to-r from-blue-700 via-purple-700 to-indigo-700
  bg-200 animate-hero-gradient-bg">

        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 text-white">
          <h1 className="text-5xl md:text-6xl font-bold text-orange-500 mb-4 tracking-wide drop-shadow-lg">
            CONTACT US
          </h1>
          <p className="text-lg md:text-xl font-light leading-relaxed max-w-2xl mx-auto">
            Need an expert? You are more than welcomed to leave your contact
            info and we will be in touch shortly
          </p>
        </div>
      </div>

      {/* Contact Info Cards Section */}
      <div className="h-full container mx-auto bg-gray-900 px-4 py-16 -mt-20 relative z-20"> {/* -mt-20 to make it overlap the hero */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-gray-700 shadow-xl rounded-lg p-8">
          {/* Visit Us Card */}
          <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-lg transition-transform transform hover:scale-105 hover:shadow-lg">
            <div className="text-orange-500 text-5xl mb-4">
              <FaHome />
            </div>
            <h3 className="text-xl font-semibold text-gray-400 mb-2">VISIT US</h3>
            <p className="text-gray-400 mb-4 max-w-xs">
              Technopolis, BP-Block Sector V, Biddhannager
            </p>
            <p className="text-gray-400 font-medium">Kolkata - 700 091, West-Bengal, India</p>
          </div>

          {/* Call Us Card */}
          <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-lg transition-transform transform hover:scale-105 hover:shadow-lg">
            <div className="text-orange-500 text-5xl mb-4">
              <FaPhoneAlt />
            </div>
            <h3 className="text-xl font-semibold text-gray-200 mb-2">CALL US</h3>
            <p className="text-gray-400 mb-4 max-w-xs">
              On our toll-free helpline
            </p>
            <p className="text-gray-400 font-medium">+91 6292-090-132</p>
          </div>

          {/* Contact Us Card */}
          <div className="flex flex-col items-center text-center p-6 bg-gray-800 rounded-lg transition-transform transform hover:scale-105 hover:shadow-lg">
            <div className="text-orange-500 text-5xl mb-4">
              <FaEnvelope />
            </div>
            <h3 className="text-xl font-semibold text-gray-200 mb-2">CONTACT US</h3>
            <p className="text-gray-400 mb-4 max-w-xs">
             On our consumer help e-mail at :
            </p>
            <p className="text-gray-400 font-medium">xpeditionorg@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;