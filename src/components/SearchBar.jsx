import React from 'react';
import { FiSearch } from 'react-icons/fi';

export default function SearchBar() {
  return (
    <div className="relative w-full flex justify-center mt-4 md:-mt-12 z-20">
      <div className="flex flex-col md:flex-row items-stretch md:items-center bg-white shadow-lg rounded-2xl md:rounded-full px-4 py-3 w-[94%] md:w-[70%] gap-3 border border-gray-200">
        <FiSearch className="text-gray-500 text-xl ml-2" />
        <input
          type="text"
          placeholder="Search"
          className="flex-1 outline-none text-gray-700 placeholder-gray-400 px-2"
        />

        <div className="flex items-center md:border-l border-gray-200 md:px-3">
          <select className="bg-transparent text-gray-700 outline-none w-full md:w-auto">
            <option>Builders</option>
            <option>Plumbers</option>
            <option>Electricians</option>
          </select>
        </div>

        <div className="flex items-center md:border-l border-gray-200 md:px-3">
          <select className="bg-transparent text-gray-700 outline-none w-full md:w-auto">
            <option>Location</option>
            <option>Harare</option>
            <option>Bulawayo</option>
            <option>Mutare</option>
          </select>
        </div>

        <button className="bg-sky-500 text-white px-4 md:px-6 py-2 rounded-full font-semibold hover:bg-sky-600 transition w-full md:w-auto">
          Search
        </button>
      </div>
    </div>
  );
}
