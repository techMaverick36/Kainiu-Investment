import React from "react";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";
import { navLinks } from "../utils/constants";
import { Link } from "react-router-dom";
const Footer = () => {
  return (
    <footer className="bg-gray-900 montserrat">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4 playfair-display">
              Kainiu Investments Limited
            </h3>
            <p className="text-gray-400">
              Premium tricycles, two-wheeled motorcycles, tuk-tuks, and spare
              parts for all your needs.
            </p>
          </div>
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.href}
                    className="text-gray-400 hover:text-white transition duration-300"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="flex items-center text-gray-400">
                <FaPhoneAlt className="mr-2" /> +256 761 015 269
              </li>
              <li className="flex items-center text-gray-400">
                <FaEnvelope className="mr-2" /> kainiuinvestments@gmail.com
              </li>
              <li className="flex items-center text-gray-400">
                <FaMapMarkerAlt className="mr-2" /> Kampala, Ndeeba
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-gray-700">
          <p className="text-gray-400 text-center">
            © {new Date().getFullYear()} Kainiu Investments Limited. All rights
            reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
