import React from "react";
import Logo from "../assets/logo.png";
const Navbar = () => {
  return (
    <nav className="bg- bg-transparent text-white">
      <div className="container mx-auto flex items-center justify-between">
        <div className="text-lg font-bold justify-start">
          <img src={Logo} alt="Logo" />
        </div>
        <div className="space-x-4 justify-center">
          <a href="#" className="hover:text-gray-400">
            Home
          </a>
          <a href="#" className="hover:text-gray-400">
            About
          </a>
          <a href="#" className="hover:text-gray-400">
            Menu
          </a>
          <a href="#" className="hover:text-gray-400">
            Order
          </a>
          <a href="#" className="hover:text-gray-400">
            Contact
          </a>
          <a href="#" className="hover:text-gray-400">
            Blog
          </a>
          <a href="#" className="hover:text-gray-400">
            Shop
          </a>
        </div>
        <div className="space-x-4 justify-end pr-4">
          <button className="bg-[#D68240] hover:bg-orange-800 text-white font-bold py-2 px-4 rounded">
            Reservation
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
