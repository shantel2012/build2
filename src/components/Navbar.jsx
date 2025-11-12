import React from "react";
import logo from "../assets/logo.png"; // replace with your Buildlinks logo
import user from "../assets/user.jpg"; // replace with your user image

const Navbar = () => {
  return (
    <header className="absolute top-0 left-0 w-full flex items-center justify-between px-8 py-4 z-50">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <img src={logo} alt="Buildlinks Logo" className="w-10 h-10 rounded-full" />
        <h1 className="text-xl font-bold text-white">
          Build<span className="text-sky-400">links</span>
        </h1>
      </div>

      {/* Center Navigation */}
      <nav className="bg-white/30 backdrop-blur-md flex items-center gap-6 px-8 py-2 rounded-full shadow-md border border-white/40">
        {["Home", "Service", "About Us", "Projects", "Contact Us"].map(
          (item, idx) => (
            <a
              key={idx}
              href="#"
              className="text-black font-medium hover:text-sky-500 transition duration-200"
            >
              {item}
            </a>
          )
        )}
      </nav>

      {/* Right Buttons */}
      <div className="flex items-center gap-4">
        <button className="bg-sky-500 hover:bg-sky-600 text-white px-5 py-2 rounded-full font-semibold transition">
          Register
        </button>
        <img
          src={user}
          alt="User"
          className="w-10 h-10 rounded-full border-2 border-sky-400 object-cover"
        />
      </div>
    </header>
  );
};

export default Navbar;
