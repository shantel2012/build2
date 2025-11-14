import React from 'react';
import { Link } from 'react-router-dom';
import banner from '../assets/kly.jpg';

const GalleryCTA = () => {
  return (
    <section className="px-4 md:px-20">
      <div className="relative rounded-[28px] overflow-hidden">
        <img src={banner} alt="gallery banner" className="w-full h-64 md:h-72 lg:h-80 object-cover" />
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="absolute inset-0 flex items-center justify-center px-4">
          <div className="border-[3px] border-sky-400 rounded-md px-6 py-3">
            <h2 className="text-white text-4xl md:text-6xl font-extrabold text-center leading-tight">
              See Our Gallery  With Our
              <br className="hidden md:block" />
              Project
            </h2>
          </div>
        </div>
        <Link
          to="/gallery"
          className="absolute bottom-3 right-3 bg-sky-500 text-white text-sm px-4 py-1.5 rounded-md hover:bg-sky-600"
          aria-label="Go to Gallery"
        >
          Gallery
        </Link>
      </div>
    </section>
  );
};

export default GalleryCTA;
