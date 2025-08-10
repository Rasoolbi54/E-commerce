import React, { useEffect, useRef, useState } from "react";
import { IoCloseOutline } from "react-icons/io5";
import Slider from "rc-slider";
import { CiFilter } from "react-icons/ci";
import "rc-slider/assets/index.css";

function Filters({ filters, setFilters }) {
  const [filterClick, setFilterClick] = useState(false);
  const [priceRange, setPriceRange] = useState(filters.priceRange);
  const sidebarRef = useRef();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setFilterClick(false);
      }
    };

    if (filterClick) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [filterClick]);

  const handlePriceClick = () => {
    setFilters((prev) => ({ ...prev, priceRange: priceRange }));
    setFilterClick(false);
  };

  const handleCategoryChange = (category) => {
    setFilters((prev) => {
      const updatedCategories = prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category];
      return { ...prev, categories: updatedCategories };
    });
  };

 


  return (
    <div>
      <p
        onClick={() => setFilterClick(true)}
        className="hover:cursor-pointer text-gray-500 hover:text-[#670D2F] flex justify-start items-center font-poppins"
      >
        <CiFilter />
        Filter
      </p>

      <div
        ref={sidebarRef}
        className={`bg-white text-black fixed top-0 bottom-0 left-0 transition-all duration-300 shadow-md z-50 overflow-hidden ${
          filterClick ? "w-[70%] sm:w-[22%] p-4" : "w-0"
        }`}
      >
        {filterClick && (
          <div className="font-libre">
            {/* Header */}
            <div className="flex text-xl justify-between items-center border-b border-gray-200 p-2">
              <p>FILTER</p>
              <IoCloseOutline
                size={25}
                className="transition-transform duration-300 hover:rotate-180 cursor-pointer"
                onClick={() => setFilterClick(false)}
              />
            </div>

            {/* Price Filter */}
            <div className="pt-6 border-b pb-5 border-gray-200">
              <p className="text-md mb-5 border-b w-10">Price</p>
              <div className="px-2">
                <Slider
                  range
                  min={0}
                  max={599}
                  value={priceRange}
                  onChange={setPriceRange}
                  trackStyle={[{ backgroundColor: "#670D2F", height: 4 }]}
                  handleStyle={[
                    {
                      height: 18,
                      width: 6,
                      backgroundColor: "#670D2F",
                      border: "none",
                      marginTop: -7,
                    },
                    {
                      height: 18,
                      width: 6,
                      backgroundColor: "#670D2F",
                      border: "none",
                      marginTop: -7,
                    },
                  ]}
                  railStyle={{ backgroundColor: "#A855F7", height: 4 }}
                />
              </div>
              <p className="mt-3 text-gray-700 pl-2 text-sm md:text-md">
                Price: <span className="text-black font-semibold">₹{priceRange[0]}</span> —{" "}
                <span className="text-black font-semibold">₹{priceRange[1]}</span>
              </p>
              <div className="mt-4 pl-2">
                <button
                  className="px-6 py-1.5 border border-black rounded-full text-sm font-semibold hover:bg-black hover:text-white transition-all"
                  onClick={handlePriceClick}
                >
                  FILTER
                </button>
              </div>
            </div>

            {/* Availability */}
            <div className="pt-6 border-b pb-5 border-gray-200">
              <p className="text-md mb-5 border-b w-20">Availability</p>

              <div className="flex justify-start gap-2 pb-3 text-sm md:text-md">
                <input
                  type="checkbox"
                  className="accent-[#670D2F] w-4 h-4 cursor-pointer"
                  checked={filters.inStock}
                  onChange={() =>
                    setFilters((prev) => ({
                      ...prev,
                      inStock: !prev.inStock,
                    }))
                  }
                />
                <label>In Stock</label>
              </div>

              <div className="flex justify-start gap-2 text-sm md:text-md">
                <input
                  type="checkbox"
                  className="accent-[#670D2F] w-4 h-4 cursor-pointer"
                  checked={filters.outOfStock}
                  onChange={() =>
                    setFilters((prev) => ({
                      ...prev,
                      outOfStock: !prev.outOfStock,
                    }))
                  }
                />
                <label>Out Of Stock</label>
              </div>
            </div>

            {/* Categories */}
            <div className="pt-6 border-b pb-5 border-gray-200">
              <p className="text-md mb-5 border-b w-20">Categories</p>

              {["Men", "Women", "Kids"].map((category) => (
                <div
                  key={category}
                  className="flex justify-start gap-2 pb-3 text-sm md:text-md"
                >
                  <input
                    type="checkbox"
                    className="accent-[#670D2F] w-4 h-4 cursor-pointer"
                    checked={filters.categories.includes(category)}
                    onChange={() => handleCategoryChange(category)}
                  />
                  <label>{category}</label>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Filters;
