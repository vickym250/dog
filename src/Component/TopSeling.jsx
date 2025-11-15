import React from "react";
import dog3 from "../assets/dog3.png";

const dogs = [
  {
    name: "American Eskimo",
    description:
      "This breed is smart, learns quickly, and excels at performing tricks.",
    price: "Rs. 65,000/-",
    image: dog3,
  },
  {
    name: "American Eskimo",
    description:
      "This breed is smart, learns quickly, and excels at performing tricks.",
    price: "Rs. 65,000/-",
    image: dog3,
  },
  {
    name: "American Eskimo",
    description:
      "This breed is smart, learns quickly, and excels at performing tricks.",
    price: "Rs. 65,000/-",
    image: dog3,
  },
];

export default function TopSellingDogs() {
  return (
    <div className="py-12 px-4 md:px-16 bg-[#111f13] text-white">
      <h2 className="text-center text-3xl md:text-4xl font-semibold mb-10">
        <span className="border-l-4 border-green-500 pl-2">Top Selling Dogs</span>
      </h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8">
        {dogs.map((dog, index) => (
          <div
            key={index}
            className="bg-[#1c2a1d] p-6 rounded-3xl flex flex-col items-center text-center shadow-lg hover:scale-[1.03] transition-all duration-300"
          >
            <img
              src={dog.image}
              alt={dog.name}
              className="h-52 object-contain mb-4 drop-shadow-xl"
              data-aos="fade-right"
            />

            <h3
              className="text-xl font-semibold mb-2 capitalize"
              data-aos="fade-left"
            >
              {dog.name}
            </h3>

            <p
              className="text-sm text-gray-300 mb-4 leading-relaxed"
              data-aos="fade-right"
            >
              {dog.description}
            </p>

            <div
              className="text-lg font-semibold text-green-400 mb-4"
              data-aos="fade-left"
            >
              {dog.price}
            </div>

            <button
              className="bg-transparent border border-white rounded-full p-2 hover:bg-green-600 transition-all"
              data-aos="fade-right"
            >
              🛒
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
