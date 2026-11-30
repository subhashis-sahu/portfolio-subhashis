import React, { useState, useEffect } from "react";
import "./Hero.css";

const roles = ["JAVA", "WEB", "ANDROID", "BACKEND", "FULL STACK"];

function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prevIndex) => (prevIndex + 1) % roles.length);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      className="w-full min-h-screen
       flex items-center justify-center px-6"
      id="hero"
    >
      <div className="flex flex-col items-center text-center">

        <h1 className="flex flex-col sm:flex-row items-center gap-3 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight tracking-tight">

          <span >
            <span
              key={index}
              className="glitch-text"
              data-text={roles[index]}
            >
              {roles[index]}
            </span>
          </span>

          <span className="text-teal-400">
            DEVELOPER
          </span>

        </h1>

        <p className="mt-6 text-gray-400 text-base md:text-lg leading-relaxed max-w-xl">
          I build secure, scalable, and efficient web applications
          using Java, Spring Boot, React, and modern database
          technologies.
        </p>

        <div className="mt-8 flex flex-wrap justify-center items-center gap-4">
          <button
            onClick={() =>
              window.open(
                "https://mail.google.com/mail/?view=cm&fs=1&to=sahusubha371@gmail.com&su=Hiring%20Inquiry",
                "_blank",
                "noopener,noreferrer"
              )
            }
            className="bg-teal-500 hover:bg-teal-400 px-6 py-3 rounded-lg text-black font-medium zoom-hover transition-all duration-300"
          >
            Hire Me
          </button>

          <a
            href="/subhashis_resume.pdf"
            download="subhashis_resume.pdf"
            className="border border-gray-600 px-6 py-3 rounded-lg font-medium hover:bg-gray-800 hover:border-teal-400 zoom-hover transition-all duration-300"
          >
            Download CV
          </a>
        </div>

      </div>
    </section>
  );
}

export default Hero;