
import React from "react";

function Journey() {
  const journeyData = [
    {
      image: "/images/pic1.png",
      text: "This picture captures a proud milestone for our company — the signing and submission of the Memorandum of Understanding (MoU) at XIM University, Sundarpada, Bhubaneswar, on 12 November 2026. It marks an important step towards building a strong institutional partnership and creating new opportunities for collaboration, innovation, and growth."
    },
    {
      image: "/images/child1.jpeg",
      text: "This group photograph captures a memorable moment with all the participating startups, alongside Dr. Asutosh Acharya and Parul Barik. It represents a wonderful opportunity to connect, collaborate, share ideas, and build meaningful relationships within the startup ecosystem."
    }
    
  ];

  return (
    <section className="mt-5 px-6 py-20 bg-[#1c222a] text-gray-200">
      <div className="max-w-5xl mx-auto space-y-24">

        {journeyData.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col md:flex-row items-center gap-10 ${
              index % 2 !== 0 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* IMAGE */}
            <div className="w-full md:w-1/2 flex justify-center">
              <img
                src={item.image}
                alt={`Journey stage ${index + 1}`}
                className="
                  w-full
                  max-w-md
                  h-72
                  object-cover
                  rounded-xl
                  shadow-lg
                  transition duration-500
                  hover:scale-105
                "
              />
            </div>

            {/* TEXT */}
            <div className="w-full md:w-1/2 text-center md:text-left">
              <p className="text-lg leading-relaxed text-gray-300">
                {item.text}
              </p>
            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Journey;
