import React, { useContext, useEffect, useState } from "react";
import { shopContext } from "../context/ShopContext";
import Filters from "../components/Filters";
import Sort from "../components/Sort";
import ProductItem from "../components/ProductItem";
import { IoCloseOutline } from "react-icons/io5";
// import heroImg from "../assets/jwelleryHeroo.jpeg";

function Collection() {
  const { products,search , setSearch ,showSearch} = useContext(shopContext);
  const [filterProducts, setFilterProducts] = useState([]);
  const [sortOption, setSortOption] = useState("bestseller");
const [filters, setFilters] = useState({
  priceRange: [0, 599],
  inStock: false,
  outOfStock: false,
  categories: [],
});



useEffect(() => {
  let updated = [...products];

  if(showSearch && search){
    updated = updated.filter((item)=> item.name.toLowerCase().includes(search.toLowerCase()))
  }



  // Price filter
  updated = updated.filter(
    (item) =>
      item.price >= filters.priceRange[0] &&
      item.price <= filters.priceRange[1]
  );

  // Stock filter
  if (filters.inStock && !filters.outOfStock) {
    updated = updated.filter((item) => item.inStock === true);
  } else if (!filters.inStock && filters.outOfStock) {
    updated = updated.filter((item) => item.inStock === false);
  }
  // If both or none are selected, show all (no filter applied)

  // Category filter
  if (filters.categories.length > 0) {
    updated = updated.filter((item) =>
      filters.categories.includes(item.category)
    );
  }

  // Sorting
  switch (sortOption) {
    case "low-high":
      updated.sort((a, b) => a.price - b.price);
      break;
    case "high-low":
      updated.sort((a, b) => b.price - a.price);
      break;
    case "latest":
      updated.sort(
        (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
      );
      break;
    case "bestseller":
    default:
      updated.sort((a, b) => b.bestseller - a.bestseller);
      break;
  }

  setFilterProducts(updated);
}, [products, sortOption, filters, search , showSearch]);

  const handleSortChange = (sortType)=>{
    setSortOption(sortType);
  }



  const clearAllFilters = () => {
  setFilters({
    priceRange: [0, 599],
    inStock: false,
    outOfStock: false,
    categories: [],
  });
};

  

  return (
    <div className="mb-16">
      {/* Hero Banner */}
      <div className="w-full h-full sm:h-[300px]  mb-7 sm:mb-10">
        <img
          src='https://i.pinimg.com/1200x/23/0c/8e/230c8e6906918589f50700b14bae7ee8.jpg'
          alt="Jewellery Banner"
          className="w-full h-full rounded-md"
        />
        {/* Optional overlay text */}
        {/* <div className="absolute bottom-4 left-6 text-white text-2xl sm:text-3xl font-bold">
          Jewellery Collection
        </div> */}
      </div>

      {/* Header Section: Filters | Title | Sort */}
     <div className="px-4 mb-6">
  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
    
    {/* Row for Desktop: Filter | Title | Sort */}
    <div className="hidden sm:flex justify-between items-center w-full">
      <Filters filters={filters} setFilters={setFilters} />
      <p className="text-2xl font-semibold tracking-wider border-b-2 border-[#670D2F] pb-1">
        ALL COLLECTIONS
      </p>
      <Sort sortOption={sortOption} onSortChange={handleSortChange} />
    </div>

    {/* Column for Mobile: Title, then Row for Filters & Sort */}
    <div className="flex flex-col sm:hidden gap-3">
      <p className="text-xl text-center font-semibold tracking-wider border-b-2 border-[#670D2F] pb-1">
        ALL COLLECTIONS
      </p>
      <div className="flex justify-between items-center">
        <Filters filters={filters} setFilters={setFilters} />
        <Sort sortOption={sortOption} onSortChange={handleSortChange} />
      </div>
    </div>
    
  </div>
</div>

      {/* Filter Summary Section */}
<div className="flex flex-wrap items-center gap-3 px-4 mb-6">
  <p className="text-sm font-medium text-[#670D2F]">
    {filterProducts.length} Products Found
  </p>

  {filters.inStock && (
    <span className="text-sm border-l pl-3 flex items-center gap-1">
     <IoCloseOutline /> In Stock
    </span>
  )}
  {filters.outOfStock && (
    <span className="text-sm border-l pl-3 flex items-center gap-1">
      <IoCloseOutline /> Out of Stock
    </span>
  )}
  {filters.categories.map((cat, index) => (
    <span
      key={index}
      className="text-sm border-l pl-3 flex items-center gap-1"
    >
      ✖ {cat}
    </span>
  ))}

  {(filters.inStock || filters.outOfStock || filters.categories.length > 0) && (
    <button
      onClick={clearAllFilters}
      className="ml-auto bg-[#670D2F] text-white px-4 py-1 rounded-full text-sm font-medium flex items-center gap-1"
    >
      <IoCloseOutline className="font-bold" size={22}/> Clear all
    </button>
  )}
</div>


      {/* Products Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5 sm:gap-6 px-4">
        {filterProducts.map((item, index) => (
          <ProductItem
            key={index}
            id={item._id}
            name={item.name}
            price={item.price}
            image={item.image}
          />
        ))}
      </div>
    </div>
  );
}

export default Collection;
