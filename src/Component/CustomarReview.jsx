import React from "react";

const reviews = [
  {
    name: "Maln Josi",
    image: "/images/maln.png",
    rating: 4.5,
    feedback:
      "I have been able to find several perspective puppy owners through Good Dog. What I like best is that I am able to review the applications and make judgments as to where I desire my puppies to be placed.",
  },
  {
    name: "Alina Thakur",
    image: "/images/alina.png",
    rating: 5,
    feedback:
      "The associates here are trustworthy, helpful, extremely professional, kind and knowledgeable. They truly care about our fur babies and I highly recommend them!",
  },
  {
    name: "Max Makvana",
    image: "/images/max.png",
    rating: 4.5,
    feedback:
      "I love the Good Dog platform! So many free resources for breeders and buyers. I learned so much from the educational section and breeder community.",
  },
];

export default function CustomerReviews() {
  return (
    <div className="bg-[#111f13] text-white py-12 px-4 md:px-16">
      <h2 className="text-center text-3xl md:text-4xl font-semibold mb-10">
        <span className="border-l-4 border-green-500 pl-3 inline-block">
          Customer Review
        </span>
      </h2>

      {/* Responsive Grid */}
      <div
        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8"
        data-aos="fade-up"
      >
        {reviews.map((review, index) => (
          <ReviewCard review={review} key={index} />
        ))}
      </div>
    </div>
  );
}

function ReviewCard({ review }) {
  return (
    <div className="bg-[#1c2a1d] p-6 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-300 space-y-4">
      
      {/* Profile */}
      <div className="flex items-center space-x-4">
        <img
          src={review.image}
          alt={review.name}
          className="w-12 h-12 rounded-full object-cover border border-gray-500"
        />

        <div>
          <h4 className="font-semibold text-lg">{review.name}</h4>

          {/* Stars */}
          <div className="text-yellow-400 text-sm flex items-center">
            {"★".repeat(Math.floor(review.rating))}
            {review.rating % 1 !== 0 && "½"}
          </div>
        </div>
      </div>

      {/* Message */}
      <p className="text-gray-300 text-sm leading-relaxed">{review.feedback}</p>
    </div>
  );
}
