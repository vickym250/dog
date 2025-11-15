import React from "react";
import dog2 from "../assets/dog2.png";

const DogCard = () => {
  return (
    <div className="container mx-auto mt-20 mb-20 bg-[#1f2b20] text-white rounded-2xl p-6 flex flex-col md:flex-row items-center gap-10 border border-white shadow-lg">

      {/* IMAGE */}
      <img
        src={dog2}
        alt="American Eskimo"
        className="w-full md:w-1/2 h-auto object-cover rounded-2xl"
      />

      {/* TEXT CONTENT */}
      <div className="w-full md:w-1/2">
        <h2 className="text-4xl md:text-6xl font-semibold leading-tight">
          American Eskimo
        </h2>

        <p className="text-lg md:text-2xl mt-2 mb-4 text-gray-300">
          This breed is smart, learns quickly, and excels at performing tricks.
        </p>

        <p className="text-xl md:text-2xl font-bold mb-4">Rs. 65,000/-</p>

        {/* BUTTONS */}
        <div className="flex gap-4">
          <button className="px-5 py-2 bg-transparent border border-white rounded-lg hover:bg-white hover:text-black transition">
            Buy Now
          </button>
          <button className="px-4 py-2 border border-white rounded-lg hover:bg-white hover:text-black transition">
            🛍️
          </button>
        </div>

        {/* GREEN BOXES */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          <div className="h-20 bg-green-500 rounded-xl"></div>
          <div className="h-20 bg-green-500 rounded-xl"></div>
          <div className="h-20 bg-green-500 rounded-xl"></div>
          <div className="h-20 bg-green-500 rounded-xl"></div>
        </div>
      </div>
    </div>
  );
};

export default DogCard;
