// import React from "react";
// import logo from "../assets/logo.jpg"; // replace with your Buildlinks logo
// import user from "../assets/avatar.jpg"; // replace with your user image

// const Navbar = () => {
//   return (
//     <header className="absolute top-0 left-0 w-full flex items-center justify-between px-8 py-4 z-50">
//       {/* Logo Section */}
//       <div className="flex items-center gap-2">
//         <img src={logo} alt="Buildlinks Logo" className="w-10 h-10 rounded-full" />
//         <h1 className="text-xl font-bold text-white">
//           Build<span className="text-sky-400">links</span>
//         </h1>
//       </div>

//       {/* Center Navigation */}
//       <nav className="bg-white/30 backdrop-blur-md flex items-center gap-6 px-8 py-2 rounded-full shadow-md border border-white/40">
//         {["Home", "Service", "About Us", "Projects", "Contact Us"].map(
//           (item, idx) => (
//             <a
//               key={idx}
//               href="#"
//               className="text-black font-medium hover:text-sky-500 transition duration-200"
//             >
//               {item}
//             </a>
//           )
//         )}
//       </nav>

//       {/* Right Buttons */}
//       <div className="flex items-center gap-4">
//         <button className="bg-sky-500 hover:bg-sky-600 text-white px-5 py-2 rounded-full font-semibold transition">
//           Register
//         </button>
//         <img
//           src={user}
//           alt="User"
//           className="w-10 h-10 rounded-full border-2 border-sky-400 object-cover"
//         />
//       </div>
//     </header>
//   );
// };

// export default Navbar;






import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";
import user from "../assets/avatar.jpg";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="absolute top-0 left-0 w-full flex items-center justify-between px-4 md:px-8 py-4 z-50">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <img src={logo} alt="Buildlinks Logo" className="w-8 h-8 md:w-10 md:h-10 rounded-full" />
        <h1 className="text-lg md:text-xl font-bold text-white">
          Build<span className="text-sky-400">links</span>
        </h1>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex bg-white/30 backdrop-blur-md items-center gap-6 px-8 py-2 rounded-full shadow-md border border-white/40">
        <Link to="/" className="text-black font-medium hover:text-sky-500 transition duration-200">
          Home
        </Link>
        <Link to="/servicepage" className="text-black font-medium hover:text-sky-500 transition duration-200">
          Service
        </Link>
        <Link to="/about" className="text-black font-medium hover:text-sky-500 transition duration-200">
          About Us
        </Link>
        <Link to="/projects" className="text-black font-medium hover:text-sky-500 transition duration-200">
          Projects
        </Link>
        <Link to="/contact" className="text-black font-medium hover:text-sky-500 transition duration-200">
          Contact Us
        </Link>
      </nav>

      {/* Desktop Right Section */}
      <div className="hidden md:flex items-center gap-4">
        <button className="bg-sky-500 hover:bg-sky-600 text-white px-5 py-2 rounded-full font-semibold transition">
          Register
        </button>
        <img
          src={user}
          alt="User"
          className="w-10 h-10 rounded-full border-2 border-sky-400 object-cover"
        />
      </div>

      {/* Mobile Menu Button */}
      <button
        onClick={toggleMobileMenu}
        className="md:hidden text-white p-2 focus:outline-none"
        aria-label="Toggle mobile menu"
      >
        <div className="w-6 h-6 flex flex-col justify-center items-center">
          <span className={`block w-5 h-0.5 bg-white transition-transform duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-1' : '-translate-y-1'}`}></span>
          <span className={`block w-5 h-0.5 bg-white transition-opacity duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
          <span className={`block w-5 h-0.5 bg-white transition-transform duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-1' : 'translate-y-1'}`}></span>
        </div>
      </button>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-16 bg-black/50 backdrop-blur-sm z-40" onClick={closeMobileMenu}>
          <nav className="bg-white/95 backdrop-blur-md mx-4 mt-4 rounded-2xl shadow-lg border border-white/40 overflow-hidden">
            <div className="flex flex-col py-4">
              <Link
                to="/"
                onClick={closeMobileMenu}
                className="px-6 py-3 text-gray-800 font-medium hover:bg-sky-50 hover:text-sky-600 transition duration-200"
              >
                Home
              </Link>
              <Link
                to="/servicepage"
                onClick={closeMobileMenu}
                className="px-6 py-3 text-gray-800 font-medium hover:bg-sky-50 hover:text-sky-600 transition duration-200"
              >
                Service
              </Link>
              <Link
                to="/about"
                onClick={closeMobileMenu}
                className="px-6 py-3 text-gray-800 font-medium hover:bg-sky-50 hover:text-sky-600 transition duration-200"
              >
                About Us
              </Link>
              <Link
                to="/projects"
                onClick={closeMobileMenu}
                className="px-6 py-3 text-gray-800 font-medium hover:bg-sky-50 hover:text-sky-600 transition duration-200"
              >
                Projects
              </Link>
              <Link
                to="/contact"
                onClick={closeMobileMenu}
                className="px-6 py-3 text-gray-800 font-medium hover:bg-sky-50 hover:text-sky-600 transition duration-200"
              >
                Contact Us
              </Link>
              <div className="border-t border-gray-200 mt-2 pt-4 px-6">
                <button className="w-full bg-sky-500 hover:bg-sky-600 text-white py-2 rounded-full font-semibold transition mb-3">
                  Register
                </button>
                <div className="flex items-center gap-3">
                  <img
                    src={user}
                    alt="User"
                    className="w-8 h-8 rounded-full border-2 border-sky-400 object-cover"
                  />
                  <span className="text-gray-700 font-medium">Profile</span>
                </div>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
