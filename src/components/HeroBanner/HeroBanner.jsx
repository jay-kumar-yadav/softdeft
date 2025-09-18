import React from "react";

const HeroBanner = () => {
  return (
    <div className="w-full h-64 flex justify-end overflow-hidden ">
      <section className="relative w-full md:w-4/5 lg:w-3/4 bg-blue-500 text-white py-12 px-8 rounded-xl shadow-lg flex items-center overflow-visible">
        {/* Text content */}
        <div className="z-10 flex-1 pr-6">
          <h1 className="text-2xl md:text-4xl lg:text-xl leading-tight">
            Adidas Men Running
          </h1>
          <div className="mt-6">
            <h1 className="text-2xl md:text-4xl lg:text-xl leading-tight">Sneakers</h1>
            <p className="text-lg md:text-xl opacity-90 -mt-2">
            Performance and design taken right to the edge.
          </p>
          </div>
          
         <button className="mt-6 px-6 py-3  text-white underline font-semibold ">
            Shop Now
          </button>
        </div>

        {/* Image overlapping to the right */}
        <div className="absolute top-0 left-[38%] h-full flex items-center pointer-events-none">
          <img
            src="https://images.unsplash.com/flagged/photo-1556637640-2c80d3201be8?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt="Adidas Men Running Sneakers"
            className="relative w-40 md:w-64 lg:w-80 object-contain transform translate-x-1/4 md:translate-x-1/3 lg:translate-x-1/2 "
          />
        </div>
      </section>
    </div>
  );
};

export default HeroBanner;
