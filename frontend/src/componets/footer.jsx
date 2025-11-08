import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Company Info */}
        <div>
          <h3 className="text-2xl font-bold text-orange-500 mb-3">Bhandhavya Matrimony</h3>
          <p className="text-sm leading-relaxed mb-4">
            Find your perfect life partner with trust and compatibility.  
            We’re committed to helping you build meaningful relationships that last a lifetime.
          </p>
          <div className="flex space-x-4 text-2xl">
            <a href="#" aria-label="Facebook" className="hover:text-orange-500">📘</a>
            <a href="#" aria-label="Instagram" className="hover:text-orange-500">📷</a>
            <a href="#" aria-label="Twitter" className="hover:text-orange-500">🐦</a>
            <a href="#" aria-label="LinkedIn" className="hover:text-orange-500">💼</a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-orange-500">Home</Link></li>
            <li><Link to="/about" className="hover:text-orange-500">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-orange-500">Contact</Link></li>
            <li><Link to="/register" className="hover:text-orange-500">Register</Link></li>
            <li><Link to="/login" className="hover:text-orange-500">Login</Link></li>
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Our Services</h4>
          <ul className="space-y-2">
            <li>Profile Matching</li>
            <li>Horoscope Matching</li>
            <li>Family Mediation</li>
            <li>Verified Profiles</li>
            <li>Privacy Protection</li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">Contact Info</h4>
          <div className="space-y-3 text-sm">
            <div className="flex items-start space-x-3">
              <span className="text-lg">📧</span>
              <div>
                <p className="font-semibold text-white">Email</p>
                <a href="mailto:info@bhandhvymatrimony.in" className="hover:text-orange-500">
                  info@bhandhvymatrimony.in
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-lg">📞</span>
              <div>
                <p className="font-semibold text-white">Phone</p>
                <a href="tel:+916363686071" className="hover:text-orange-500">
                  +91 6363686071
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-lg">📞</span>
              <div>
                <p className="font-semibold text-white">Alternate</p>
                <a href="tel:+919482475666" className="hover:text-orange-500">
                  +91 9482475666
                </a>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <span className="text-lg">🏢</span>
              <div>
                <p className="font-semibold text-white">Address</p>
                <p>#1273, 9th Main, Bengaluru</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-10 border-t border-gray-800 pt-5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm">
          <p className="mb-3 md:mb-0">&copy; 2024 Bhandhavya Matrimony. All rights reserved.</p>
          <div className="flex space-x-4">
            <a href="/privacy" className="hover:text-orange-500">Privacy Policy</a>
            <a href="/terms" className="hover:text-orange-500">Terms of Service</a>
            <a href="/refund" className="hover:text-orange-500">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;