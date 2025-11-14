import React from 'react';

import ServicesHero from '../components/ServicesHero';
import SearchBar from '../components/SearchBar';
import Button from '../components/Button';
import Professionals from '../components/Professionals';
import OtherProviders from '../components/OtherProviders';
import GalleryCTA from '../components/GalleryCTA';


const ServicesPage = () => {
  return (
    <div className="font-sans pt-28 bg-white"> {/* pt-28 ensures content starts below navbar */}
      
      {/* Hero Section */}
      <ServicesHero />

      {/* Search Bar */}
      <div className="mt-10 px-4 md:px-20">
        <SearchBar />
      </div>

      {/* Buttons Section */}
      <div className="mt-6 px-4 md:px-20">
        <Button />
      </div>

      {/* Top Professionals */}
      <div className="mt-10 px-4 md:px-20">
        <Professionals />
      </div>

      

      {/* Other Providers */}
      <div className="mt-10 px-4 md:px-20">
        <OtherProviders />
      </div>

      {/* Gallery Call-to-Action */}
      <div className="mt-10 px-4 md:px-20 mb-20">
        <GalleryCTA />
      </div>

    </div>
  );
};

export default ServicesPage;
