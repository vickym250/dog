import React from "react";
import { ShoppingBag } from "lucide-react";
import dog1 from "../assets/dog1.png";
import dog2 from "../assets/dog2.png";

const trendyDogs = [
  {
    name: "Australian Shepherd",
    price: "Rs. 45,000/-",
    description:
      "Australian Shepherds are loyal, loving, and great companions for energetic children.",
    image: dog1,
    align: "left",
  },
  {
    name: "Beagle",
    price: "Rs. 40,000/-",
    description:
      "Beagles are friendly, curious, and perfect family pets with playful behavior.",
    image: dog2,
    align: "right",
  },
];

const TrendyDogCard = () => {
  return (
    <>
      <div
        className="relative -mt-[400px] bg-cover bg-center min-h-screen text-white flex flex-col items-center"
        style={{ backgroundImage: "url('/your-background-image.jpg')" }}
      >
        <h2 className="text-4xl font-bold mt-20 mb-10">
          Our <span className="text-green-400">Trendy</span> Dogs
        </h2>

        {trendyDogs.map((dog, index) => (
          <div
            key={index}
            className="relative z-10 bg-white/10 backdrop-blur-md rounded-[60px]
            flex flex-col md:flex-row p-6 md:p-12 gap-6 max-w-6xl w-full mx-4 my-20"
          >
            {/* DOG IMAGE */}
            <img
              src={dog.image}
              alt={dog.name}
              data-aos="fade-right"
              className={`w-72 h-auto absolute ${
                dog.align === "left" ? "left-10 -top-10" : "right-10 -top-10"
              } object-contain`}
            />

            {/* TEXT SECTION */}
            <div
              className={`text-left text-white max-w-xl ${
                dog.align === "left" ? "ml-auto" : "mr-auto"
              }`}
              data-aos="fade-left"
            >
              <h3 className="text-2xl font-bold mb-2">{dog.name}</h3>

              <p className="text-sm mb-4">{dog.description}</p>

              <p className="text-2xl font-bold text-white mb-4">{dog.price}</p>

              <div className="flex gap-4">
                <button className="px-6 py-2 border border-white rounded-lg text-white hover:bg-white hover:text-black transition">
                  Buy Now
                </button>

                <button className="p-2 border border-white rounded-lg hover:bg-white hover:text-black transition">
                  <ShoppingBag size={20} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default TrendyDogCard;
