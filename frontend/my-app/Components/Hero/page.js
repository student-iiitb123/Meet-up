import React from "react";
import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-16 py-20 bg-gray-50">
      {/* Left Content */}
      <div className="md:w-1/2 text-center md:text-left">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight">
          Connect with anyone, <br /> anywhere.
        </h1>
        <p className="mt-6 text-lg text-gray-600">
          Simple, secure video meetings for teams, friends, and family.  
          Start a meeting in just one click.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <Link href='/Signup'>
          <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-md">
            Get Started Free
          </button>
          </Link>
          <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition">
            Learn More
          </button>
        </div>
      </div>

      {/* Right Image / Illustration */}
      <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center">
        {/* Replace with your image */}
        <Image 
        src="/ashish.jpg" 
        alt="Zoom" 
        width={500} // Desired width
        height={300} // Desired
      />
      </div>
    </section>
  );
};

export default Hero;
