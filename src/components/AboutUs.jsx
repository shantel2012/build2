import React from "react";
import { FaCheckCircle } from "react-icons/fa";
import il from "../assets/il.PNG";
import ayanda from "../assets/ayanda.jpg";

const AboutUs = () => {
  return (
    <section className="bg-white text-gray-900 py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* LEFT IMAGE */}
        <div className="relative flex justify-center items-center w-full h-full">
          <div className="relative z-10 w-full max-w-lg">
            <img
              src={il}
              alt="Workers"
              className="rounded-3xl shadow-lg w-full h-auto object-contain"
            />
          </div>

          {/* Decorative circles */}
          <div className="absolute -top-6 left-6 flex gap-3">
            <div className="w-4 h-4 bg-blue-400 rounded-full"></div>
            <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
            <div className="w-2 h-2 bg-blue-300 rounded-full"></div>
          </div>
        </div>

        {/* RIGHT CONTENT */}
        <div className="space-y-6 relative">
          <button className="bg-blue-100 text-blue-700 font-medium px-4 py-1 rounded-full">
            About us
          </button>

          <h2 className="text-4xl font-bold text-gray-900">
            Who we <span className="text-blue-600">are</span>
          </h2>

          <p className="text-gray-600 leading-relaxed">
            At{" "}
            <span className="text-blue-600 font-semibold">
              Buildlink Zimbabwe
            </span>
            , we believe in building stronger communities—one project at a time.
            Whether you’re constructing a new home, fixing a burst pipe, or
            rewiring your office.
          </p>

          <ul className="space-y-3 text-gray-700">
            <li className="flex items-start gap-2">
              <FaCheckCircle className="text-blue-600 mt-1" />
              <span>
                Our services are affordable, and we accept credit discounts.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <FaCheckCircle className="text-blue-600 mt-1" />
              <span>Prices that are friendly and accessible for everyone.</span>
            </li>
            <li className="flex items-start gap-2">
              <FaCheckCircle className="text-blue-600 mt-1" />
              <span>
                Our builders, plumbers, and electricians are reliable and
                experienced.
              </span>
            </li>
          </ul>

          <div className="flex items-center gap-6 pt-4">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition">
              Read more
            </button>

            <div className="flex items-center gap-3">
              <img
                src={ayanda}
                alt="Ayanda Masango"
                className="w-10 h-10 rounded-full border border-blue-600"
              />
              <div>
                <h4 className="font-semibold">Ayanda Masango</h4>
                <p className="text-sm text-gray-500">
                  Call or chat with us for help
                </p>
              </div>
            </div>
          </div>

          {/* Years of experience badge */}
          <div className="absolute right-0 top-1/2 transform -translate-y-1/2 rotate-90 hidden lg:block">
            <p className="text-blue-600 font-bold text-lg">
              25+{" "}
              <span className="text-gray-400 font-medium">
                Years Of Experience
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
