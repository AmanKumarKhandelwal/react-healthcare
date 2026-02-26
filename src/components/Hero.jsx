import React, { useState } from 'react';
import slidefirst from "../img/slide-1.jpeg";
import slidesecond from "../img/slide-2.jpeg";
import slidethird from "../img/slide-3.jpeg";


const Hero = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const slides = [
    {
      image: slidefirst,
      subtitle: "Advanced Medical Care",
      title: "HEALTHIER FUTURES",
      text: "Providing cutting-edge healthcare solutions combined with compassion and expertise for every patient."
    },
    {
      image: slidesecond,
      subtitle: "Compassionate Healing",
      title: "CARE YOU TRUST",
      text: "Leveraging state-of-the-art technology for accurate diagnoses and highly effective personal treatment plans."
    },
    {
      image: slidethird,
      subtitle: "EXPERT PROFESSIONALS",
      title: "YOUR WELLNESS",
      text: "Experienced specialists working together to provide comprehensive and personalized medical attention.",
    }
  ];

  const prevSlide = () => {
    setCurrentIndex(currentIndex === 0 ? slides.length - 1 : currentIndex - 1);
  };

  const nextSlide = () => {
    setCurrentIndex(currentIndex === slides.length - 1 ? 0 : currentIndex + 1);
  };

  return (
    <div className="relative w-full h-[600px] md:h-screen bg-gray-900 text-white overflow-hidden">

      {/* 1. Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-all duration-500"
        style={{ backgroundImage: `url('${slides[currentIndex].image}')` }}
      >
        {/* Dark overlay to make text readable */}
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* 2. Teal Geometric Shape (Right Side) */}
      <div
        className="hidden md:block absolute top-0 right-0 h-full w-1/2 bg-[#126176]/90"
        style={{ clipPath: 'polygon(20% 0, 100% 0, 100% 100%, 0% 100%)' }}
      ></div>

      {/* 3. Content Text */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex items-center">
        <div className="max-w-2xl">
          <p className="text-green-400 font-bold tracking-widest uppercase mb-2">
            {slides[currentIndex].subtitle}
          </p>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
            {slides[currentIndex].title}
          </h1>
          <p className="text-lg text-gray-200 mb-8">
            {slides[currentIndex].text}
          </p>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded font-medium transition">
            Get Started
          </button>
        </div>
      </div>

      {/* 4. Navigation Buttons (No extra libraries needed) */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition"
      >
        &#10094; {/* Left Arrow HTML Entity */}
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 border border-white rounded-full flex items-center justify-center hover:bg-white hover:text-black transition"
      >
        &#10095; {/* Right Arrow HTML Entity */}
      </button>

    </div>
  );
};

export default Hero;