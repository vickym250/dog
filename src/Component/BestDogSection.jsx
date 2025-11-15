import React from "react";
import dog4 from "../assets/dog4.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

const dogs = [
  {
    title: "Best Dog Breeds",
    desc1: "We provide the most loyal and playful dogs for your family.",
    desc2: "Perfect for kids, seniors, and loving homes.",
    image: dog4,
  },
  {
    title: "Friendly and Smart",
    desc1: "Our dogs are easy to train and very affectionate.",
    desc2: "Choose your perfect companion today.",
    image: dog4,
  },
  {
    title: "Healthy & Pure Breed",
    desc1: "We deliver certified, healthy, pure-breed dogs with vaccination.",
    desc2: "Your trusted pet partner.",
    image: dog4,
  },
];

const settings = {
  dots: true,
  infinite: true,
  speed: 600,
  slidesToShow: 1,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,

  appendDots: (dots) => (
    <div className="mt-4">
      <ul className="flex justify-center space-x-3">{dots}</ul>
    </div>
  ),
  customPaging: () => (
    <div className="w-3 h-3 bg-gray-500 rounded-full hover:bg-white transition-all"></div>
  ),
};

export default function BestDogsSection() {
  return (
    <div className="bg-[#111f13] text-white py-14 px-5 md:px-16">
      <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
        <span className="border-l-4 border-green-500 pl-3">Our Best Dogs</span>
      </h2>

      <Slider {...settings}>
        {dogs.map((dog, index) => (
          <Card key={index} dog={dog} index={index} total={dogs.length} />
        ))}
      </Slider>
    </div>
  );
}

const Card = ({ dog, index, total }) => {
  return (
    <div className="bg-[#1c2a1d] rounded-3xl px-6 py-10 md:px-12 md:py-12
     flex flex-col md:flex-row items-center md:items-start justify-between">

      {/* IMAGE */}
      <div className="w-full md:w-1/3 flex justify-center md:justify-start mb-8 md:mb-0">
        <img
          src={dog.image}
          alt={dog.title}
          className="w-60 md:w-72 object-contain drop-shadow-xl hover:scale-105 transition duration-300"
        />
      </div>

      {/* CONTENT */}
      <div className="md:w-1/2 space-y-4 text-center md:text-left">
        <h3 className="text-2xl md:text-3xl font-bold">{dog.title}</h3>

        <p className="text-sm md:text-base text-gray-300">{dog.desc1}</p>
        <p className="text-sm md:text-base text-gray-300">{dog.desc2}</p>

        {/* BUTTON + SLIDE COUNT */}
        <div className="flex flex-col sm:flex-row items-center sm:justify-between gap-5 mt-8">

          <button className="border border-white rounded-md px-10 py-2 text-sm hover:bg-green-600 transition-all">
            Explore
          </button>

          <div className="flex items-center space-x-5 text-sm font-semibold">
            <span className="text-gray-400 hover:text-white cursor-pointer">&lt;</span>

            <span className="text-white">
              {String(index + 1).padStart(2, "0")}/
              {String(total).padStart(2, "0")}
            </span>

            <span className="text-gray-400 hover:text-white cursor-pointer">&gt;</span>
          </div>

        </div>
      </div>
    </div>
  );
};
