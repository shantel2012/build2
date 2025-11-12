import React from "react";
import {
  FaWhatsapp,
  FaLinkedinIn,
  FaXTwitter,
} from "react-icons/fa6";
import logo from "../assets/logo.jpg"; // replace with your image

const Footer = () => {
  return (
    <footer className="bg-[#032B44] text-white pt-8 pb-4">
      {/* --- Top Bar --- */}
      <div className="flex justify-center mb-10">
        <div className="flex items-center gap-3 border-2 border-[#00A9F4] rounded-md px-6 py-2 w-[90%] sm:w-[70%] md:w-[60%] lg:w-[50%]">
          {/* Circle Logo */}
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center overflow-hidden">
            <img
              src={logo}
              alt="Buildlinks logo"
              className="w-8 h-8 object-contain"
            />
          </div>
          {/* Text */}
          <h1 className="text-[#00A9F4] font-bold text-lg">Buildlinks</h1>
        </div>
      </div>

      {/* --- Center website link --- */}
      <div className="text-center text-xl font-medium text-[#00A9F4] mb-10">
        www.Buildlinks.com
      </div>

      {/* --- Footer Content --- */}
      <div className="container mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 text-center md:text-left px-6 md:px-16">
        {/* About */}
        <div>
          <h2 className="font-bold text-lg mb-2">About</h2>
          <p className="text-sm leading-relaxed">
            At Buildlink Zimbabwe, we believe in building stronger communities—
            one project at a time. Whether you’re constructing a new home,
            fixing a burst pipe, or rewiring your office, finding a reliable
            expert shouldn’t be complicated.
          </p>
        </div>

        {/* Links */}
        <div>
          <h2 className="font-bold text-lg mb-2">Links</h2>
          <ul className="space-y-1 text-sm">
            <li>About Us</li>
            <li>Service</li>
            <li>Contact Us</li>
            <li>Log in</li>
          </ul>
        </div>

        {/* Working Hours */}
        <div>
          <h2 className="font-bold text-lg mb-2">Working hours</h2>
          <p className="text-sm">
            Monday – Friday <br /> 8:00 – 16:00
          </p>
        </div>

        {/* Get in Touch */}
        <div>
          <h2 className="font-bold text-lg mb-2">Get In Touch</h2>
          <p className="text-sm">Phone number: +263701453434</p>
          <p className="text-sm">
            Head Office: Harare, 231 Seke Road or Mutare, Masasa 212 st
          </p>
          <p className="text-sm">Email us: Buildlinks@gmail.com</p>

          <div className="flex justify-center md:justify-start gap-3 mt-4 text-[#00A9F4]">
            <FaWhatsapp size={20} />
            <FaXTwitter size={20} />
            <FaLinkedinIn size={20} />
          </div>
        </div>
      </div>

      {/* --- Bottom Line --- */}
      <div className="border-t border-[#00A9F4] mt-10 pt-4 text-center text-sm">
        Copyright 2020 by Buildlinks
      </div>
    </footer>
  );
};

export default Footer;
