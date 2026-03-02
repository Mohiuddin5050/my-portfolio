// import React from 'react';
// import { useState } from "react";
// import { NavLink } from "react-router";
// import { FaBars, FaTimes } from "react-icons/fa";

// const Navbar = () => {
//   const [isOpen, setIsOpen] = useState(false);

//   const navLinks = [
//     { name: "Home", path: "/" },
//     { name: "About", path: "/about" },
//     { name: "Skills", path: "/skills" },
//     { name: "Projects", path: "/projects" },
//     { name: "Contact", path: "/contact" },
//   ];

//   return (
//     <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-gray-900/30 shadow-md">
//       <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-16">

//         {/* Logo / Name */}
//         <NavLink to="/" className="text-2xl font-bold text-purple-500">
//           Md Mohiuddin
//         </NavLink>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex gap-8">
//           {navLinks.map((link) => (
//             <NavLink
//               key={link.name}
//               to={link.path}
//               className={({ isActive }) =>
//                 `transition duration-300 ${
//                   isActive
//                     ? "text-purple-500 font-semibold"
//                     : "text-gray-700 dark:text-gray-300 hover:text-purple-400"
//                 }`
//               }
//             >
//               {link.name}
//             </NavLink>
//           ))}
//         </div>

//         {/* Mobile Icon */}
//         <div className="md:hidden text-xl cursor-pointer text-gray-700 dark:text-white">
//           {isOpen ? (
//             <FaTimes onClick={() => setIsOpen(false)} />
//           ) : (
//             <FaBars onClick={() => setIsOpen(true)} />
//           )}
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden bg-white dark:bg-gray-900 shadow-md px-6 pb-6">
//           {navLinks.map((link) => (
//             <NavLink
//               key={link.name}
//               to={link.path}
//               onClick={() => setIsOpen(false)}
//               className={({ isActive }) =>
//                 `block py-3 border-b transition ${
//                   isActive
//                     ? "text-purple-500 font-semibold"
//                     : "text-gray-700 dark:text-gray-300"
//                 }`
//               }
//             >
//               {link.name}
//             </NavLink>
//           ))}
//         </div>
//       )}
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState, useEffect } from "react";
import { RiMenuFold4Fill } from "react-icons/ri";
import { FaRegWindowClose } from "react-icons/fa";

const menuItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      menuItems.forEach((item) => {
        const section = document.querySelector(item.href);
        if (section && scrollPos >= section.offsetTop) {
          setActiveSection(item.name.toLowerCase());
        }
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const section = document.querySelector(href);
    if (section) {
      window.scrollTo({ top: section.offsetTop - 80, behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-gray-900/30 shadow-md">
      <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-16">
        <h1 className="text-2xl font-bold text-gray-100">
          <span className="text-purple-500">Mohiuddin</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-lg">
          {menuItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`font-bold relative transition-colors ${
                  activeSection === item.name.toLowerCase()
                    ? "text-purple-500"
                    : "text-gray-100 hover:text-purple-400"
                }`}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center z-50">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="focus:outline-none text-purple-500 text-3xl"
          >
            {isOpen ? <FaRegWindowClose /> : <RiMenuFold4Fill />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 h-full w-64 shadow-lg transform transition-transform duration-300 md:hidden z-40 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <ul className="flex flex-col px-6 pt-20 space-y-4 border-l border-b border-purple-500 backdrop-blur-xl bg-gray-900/80 rounded-bl-2xl">
          {menuItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className={`block py-2 font-bold text-lg transition-colors ${
                  activeSection === item.name.toLowerCase()
                    ? "text-purple-500"
                    : "text-gray-100 hover:text-purple-400"
                }`}
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
export default Navbar;