import React from "react";
import { FaQuoteRight } from "react-icons/fa";
import centerImg from "../assets/chipo.png"; // replace with your woman headset image
import line1 from "../assets/line 13.png";
import line2 from "../assets/line 11.png";
import line3 from "../assets/line 12.png";
import line4 from "../assets/line 14.png";

const Testimonials = () => {
  return (
    <section className="relative bg-white py-20 overflow-hidden">
      {/* Header */}
      <div className="text-center mb-10">
        <div className="inline-block bg-blue-500 text-white px-6 py-1 rounded-full text-sm font-semibold mb-4">
          Service
        </div>
        <h2 className="text-4xl font-bold text-gray-900">Testimonials</h2>
        <p className="text-blue-500 mt-2 font-medium">
          What we promise we deliver to you our customer
        </p>
      </div>

      {/* Center Content */}
      <div className="relative max-w-6xl mx-auto">
        {/* Mobile stacked layout */}
        <div className="md:hidden flex flex-col items-center gap-6 px-6">
          <img
            src={centerImg}
            alt="Customer Support"
            className="w-40 h-40 object-cover rounded-full shadow-2xl border-4 border-white"
          />
          {[{
            text: '“I needed a plumber urgently and found one within minutes on Buildlink. Fast, reliable, and professional — highly recommend!”',
          },{
            text: '“Love how professional the site looks. The rating system gave me confidence before I made any calls. Great experience!”',
          },{
            text: '“I posted a job request and received three quotes within an hour. Ended up hiring a great builder for my cottage project!”',
          },{
            text: '“The electrician I hired was amazing — punctual, polite, and got the job done right. Buildlink made it so easy to connect!”',
          }].map((item, i) => (
            <div key={i} className="bg-white w-full max-w-md p-4 rounded-lg shadow">
              <p className="text-gray-700 text-sm italic mb-2">{item.text}</p>
              <FaQuoteRight className="text-blue-500 ml-auto text-lg" />
            </div>
          ))}
        </div>

        {/* Desktop positioned layout */}
        <div className="hidden md:flex justify-center items-center">
          {/* Central Image */}
          <img
            src={centerImg}
            alt="Customer Support"
            className="w-72 h-72 object-cover rounded-full shadow-2xl z-10 border-4 border-white"
          />

          {/* Top-Left */}
          <div className="absolute top-10 left-12 bg-white w-72 p-4 rounded-lg shadow-lg">
            <p className="text-gray-700 text-sm italic mb-2">
              “I needed a plumber urgently and found one within minutes on
              Buildlink. Fast, reliable, and professional — highly recommend!”
            </p>
            <FaQuoteRight className="text-blue-500 ml-auto text-lg" />
            <img
              src={line1}
              alt="line"
              className="absolute -right-16 top-10 w-36 opacity-80"
            />
          </div>

          {/* Bottom-Left */}
          <div className="absolute bottom-10 left-12 bg-white w-72 p-4 rounded-lg shadow-lg">
            <p className="text-gray-700 text-sm italic mb-2">
              “Love how professional the site looks. The rating system gave me
              confidence before I made any calls. Great experience!”
            </p>
            <FaQuoteRight className="text-blue-500 ml-auto text-lg" />
            <img
              src={line2}
              alt="line"
              className="absolute -right-20 bottom-10 w-36 opacity-80"
            />
          </div>

          {/* Top-Right */}
          <div className="absolute top-10 right-12 bg-white w-72 p-4 rounded-lg shadow-lg">
            <p className="text-gray-700 text-sm italic mb-2">
              “I posted a job request and received three quotes within an hour.
              Ended up hiring a great builder for my cottage project!”
            </p>
            <FaQuoteRight className="text-blue-500 ml-auto text-lg" />
            <img
              src={line3}
              alt="line"
              className="absolute -left-16 top-10 w-36 opacity-80"
            />
          </div>

          {/* Bottom-Right */}
          <div className="absolute bottom-10 right-12 bg-white w-72 p-4 rounded-lg shadow-lg">
            <p className="text-gray-700 text-sm italic mb-2">
              “The electrician I hired was amazing — punctual, polite, and got the
              job done right. Buildlink made it so easy to connect!”
            </p>
            <FaQuoteRight className="text-blue-500 ml-auto text-lg" />
            <img
              src={line4}
              alt="line"
              className="absolute -left-20 bottom-10 w-36 opacity-80"
            />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center mt-16">
        <h3 className="text-blue-500 font-semibold text-lg mb-4">Chipo N.</h3>
        <button className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition font-semibold">
          Add yours
        </button>
      </div>
    </section>
  );
};

export default Testimonials;
