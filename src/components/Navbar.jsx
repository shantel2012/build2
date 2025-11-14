import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // icons for toggle
import logo from "../assets/logo.png";
import user from "../assets/user.jpg";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-transparent">
      <div className="flex items-center justify-between px-6 md:px-10 py-4">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="Buildlinks Logo" className="w-10 h-10 rounded-full" />
          <h1 className="text-xl font-bold text-white">
            Build<span className="text-sky-400">links</span>
          </h1>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex bg-white/30 backdrop-blur-md items-center gap-6 px-8 py-2 rounded-full shadow-md border border-white/40">
          {["Home", "Service", "About Us", "Projects", "Contact Us"].map((item, idx) => (
            <a
              key={idx}
              href="#"
              className="text-black font-medium hover:text-sky-500 transition duration-200"
            >
              {item}
            </a>
          ))}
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

        {/* Hamburger Button for Mobile */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-black/80 backdrop-blur-lg border-t border-white/20 transition-all duration-300 ${
          isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-5 invisible"
        }`}
      >
        <nav className="flex flex-col items-center gap-5 py-6">
          {["Home", "Service", "About Us", "Projects", "Contact Us"].map((item, idx) => (
            <a
              key={idx}
              href="#"
              onClick={() => setIsOpen(false)}
              className="text-white text-lg font-medium hover:text-sky-400 transition"
            >
              {item}
            </a>
          ))}
          <button
            onClick={() => setIsOpen(false)}
            className="bg-sky-500 hover:bg-sky-600 text-white px-6 py-2 rounded-full font-semibold transition"
          >
            Register
          </button>
          <img
            src={user}
            alt="User"
            className="w-14 h-14 rounded-full border-2 border-sky-400 object-cover"
          />
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
