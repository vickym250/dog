import React from "react";
import dog from "../assets/dog.png";
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <div className="relative w-full min-h-screen  text-white overflow-hidden">

      <div className="relative z-10 flex flex-col md:flex-row justify-between items-center h-full px-6 md:px-16 py-20">

        {/* LEFT CONTENT */}
        <div className="max-w-xl space-y-6 md:space-y-8 text-center md:text-left">
          <h1
            className="text-4xl md:text-6xl font-bold border-b-4 border-blue-400 inline-block pb-1"
            data-aos="fade-up"
          >
            Woof Gang
          </h1>

          <p
            className="text-sm md:text-lg text-gray-300 leading-relaxed"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            The rating indicates that most customers are satisfied. The official website is{" "}
            <span className="underline">woofgangbakery.com</span>. Woof Gang Bakery is known for
            premium pet services.
          </p>

          {/* BUTTONS */}
          <div className="flex justify-center md:justify-start items-center gap-4">
            <button className="px-6 py-2 bg-white text-black rounded-lg font-semibold">
              Explore
            </button>

            <button className="flex items-center gap-2 text-white hover:underline">
              <span>▶</span> Watch video
            </button>
          </div>

          {/* TESTIMONIAL */}
          <div className="bg-white/10 border border-white/20 p-4 rounded-xl backdrop-blur-md w-fit mx-auto md:mx-0 mt-8">
            <div className="flex items-center gap-3">
              <img
                src="/avatar.jpg"
                alt="Ayesha"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <p className="font-bold">Ayesha Sandamali</p>
                <p className="text-yellow-300 text-sm">⭐⭐⭐⭐✩</p>
              </div>
            </div>

            <p className="mt-2 text-sm text-gray-200">
              I find new homes for my puppies through Good Dog! The process is super easy and fast.
            </p>
          </div>
        </div>

        {/* RIGHT DOG CARD */}
        <div className="relative bg-white/10 border border-white/20 p-6 rounded-2xl backdrop-blur-lg w-full md:w-[320px] mt-12 md:mt-0 text-center">

          <img
            src={dog}
            alt="German Shepherd"
            className="w-[250px] mx-auto -mt-20 drop-shadow-2xl"
          />

          <p className="text-sm text-gray-200 mt-3">
            German Shepherd, also known as the Alsatian.
          </p>

          <h2 className="text-2xl font-bold mt-2">German Shepherd</h2>

          <Link to="/productinfo">
            <button className="mt-4 px-6 py-2 bg-white text-black font-semibold rounded-lg">
              Buy Now
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
