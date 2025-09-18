import React from "react";

const HotDeals = () => {
  return (
    <aside
      className="w-full md:w-64 bg-white shadow-sm border-r border-gray-200 
                 px-4 pt-6 min-h-[calc(100vh-80px)]" 
    >
    <ul className="space-y-10 mb-8 text-sm bg-gray-100 p-4">
        <h2 className="text-base font-semibold mb-4 uppercase text-gray-700">
        Hot Deals
      </h2>
  <li className="flex justify-between text-gray-700 hover:text-blue-600 cursor-pointer">
    <span>Nike</span> <span>2</span>
  </li>
  <li className="flex justify-between text-blue-600 font-medium cursor-pointer">
    <span>Airmax</span> <span>48</span>
  </li>
  <li className="flex justify-between text-gray-700 hover:text-blue-600 cursor-pointer">
    <span>Adidas</span> <span>15</span>
  </li>
  <li className="flex justify-between text-gray-700 hover:text-blue-600 cursor-pointer">
    <span>Vans</span> <span>23</span>
  </li>
  <li className="flex justify-between text-gray-700 hover:text-blue-600 cursor-pointer">
    <span>All Stars</span> <span>1</span>
  </li>
  <li className="flex justify-between text-gray-700 hover:text-blue-600 cursor-pointer">
    <span>Adidas</span> <span>95</span>
  </li>
</ul>


      {/* Price Range */}
      <div className="mb-8 bg-gray-100 p-4 rounded">
        <h3 className="text-sm font-semibold mb-2 uppercase text-gray-600">
          Prices
        </h3>
        <p className="text-xs text-gray-500 mb-2">Range: $13.99 - $25.99</p>
        <input
          type="range"
          min="10"
          max="100"
          className="w-full accent-blue-500"
        />
      </div>

      {/* Color Filter */}
      <div className="mb-8 bg-gray-100 p-4">
        <h3 className="text-sm font-semibold mb-3 uppercase text-gray-600">
          Color
        </h3>
        <div className="flex gap-3">
          <button className="w-5 h-5 rounded-full bg-blue-500 border hover:scale-110 transition"></button>
          <button className="w-5 h-5 rounded-full bg-black border hover:scale-110 transition"></button>
          <button className="w-5 h-5 rounded-full bg-yellow-400 border hover:scale-110 transition"></button>
          <button className="w-5 h-5 rounded-full bg-pink-500 border hover:scale-110 transition"></button>
          <button className="w-5 h-5 rounded-full bg-gray-300 border hover:scale-110 transition"></button>
        </div>
      </div>

      {/* Brand Filter */}
      <div className="mb-8 bg-gray-100 p-4">
        <h3 className="text-sm font-semibold mb-2 uppercase text-gray-600">
          Brand
        </h3>
        <ul className="space-y-6 text-sm">
          <li className="flex justify-between text-gray-700 hover:text-blue-600 cursor-pointer">
            <span>Nike</span> <span className="text-gray-500">99</span>
          </li>
          <li className="flex justify-between text-gray-700 hover:text-blue-600 cursor-pointer">
            <span>Adidas</span> <span className="text-gray-500">99</span>
          </li>
          <li className="flex justify-between text-gray-700 hover:text-blue-600 cursor-pointer">
            <span>Siemens</span> <span className="text-gray-500">99</span>
          </li>
        </ul>
      </div>

      {/* More Button */}
      <div className="mt-6">
        <button className="w-full text-sm text-gray-600 border border-gray-300 py-2 rounded hover:bg-gray-100">
          More
        </button>
      </div>
    </aside>
  );
};

export default HotDeals;
