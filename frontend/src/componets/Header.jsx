
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import logo from '../images/Basava.jpg';

const Header = () => {
  const location = useLocation();

  const isActive = (path) =>
    location.pathname === path
      ? 'text-orange-500 border-b-2 border-orange-500'
      : 'text-gray-200 hover:text-orange-400';

  return (
    <header className="bg-gray-900 shadow-lg sticky top-0 z-50">
      <div className="container mx-auto flex items-center justify-between px-6 py-3">
        {/* Logo Section */}
        <Link to="/" className="flex items-center space-x-3">
          <img
            src={logo}
            alt="Bhandhavya Matrimony Logo"
            className="w-12 h-12 rounded-full border-2 border-orange-500 shadow-md"
          />
          <h1 className="text-white text-2xl font-semibold tracking-wide">
            Bhandhavya Matrimony
          </h1>
        </Link>

        {/* Navigation Menu */}
        <nav>
          <ul className="flex space-x-8 text-lg">
            <li>
              <Link to="/" className={`${isActive('/')} transition duration-200`}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/about" className={`${isActive('/about')} transition duration-200`}>
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className={`${isActive('/contact')} transition duration-200`}>
                Contact
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
