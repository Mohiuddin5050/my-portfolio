import React, { useState } from "react";
import { NavLink } from "react-router";
import { HashLink } from "react-router-hash-link";
import { HiMenu, HiX } from "react-icons/hi";

const menuItems = [
  { name: "Home", to: "/#home" },
  { name: "About", to: "/#about" },
  { name: "Skills", to: "/#skills" },
  { name: "Projects", to: "/#projects" },
  { name: "Contact", to: "/#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-gray-900 text-white shadow-md">
      <div className="container mx-auto px-6 md:px-16 flex justify-between items-center h-16">
        
        {/* Logo */}
        <NavLink
          to="/"
          className="text-2xl font-bold text-purple-500"
        >
          Mohiuddin
        </NavLink>

        {/* Desktop Menu */}
        <nav className="hidden md:flex gap-8">
          {menuItems.map((item) => (
            <HashLink
              key={item.name}
              smooth
              to={item.to}
              className="hover:text-purple-500 transition duration-300"
            >
              {item.name}
            </HashLink>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-3xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gray-800 flex flex-col items-center py-6 gap-6">
          {menuItems.map((item) => (
            <HashLink
              key={item.name}
              smooth
              to={item.to}
              onClick={() => setIsOpen(false)}
              className="hover:text-purple-500 transition duration-300"
            >
              {item.name}
            </HashLink>
          ))}
        </div>
      )}
    </header>
  );
};

export default Navbar;