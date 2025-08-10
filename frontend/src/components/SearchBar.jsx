import React, { useContext, useEffect, useState } from "react";
import { shopContext } from "../context/ShopContext";
import { FiSearch, FiX } from "react-icons/fi";
import { useLocation } from "react-router-dom";

function SearchBar() {
  const { search, setSearch, showSearch, setShowSearch } =
    useContext(shopContext);
    const [visible , setVisible] = useState(false)

    const location  = useLocation();


    useEffect(()=>{
        console.log(location.pathname);

        if(location.pathname.includes('collection') ){
            setVisible(true)
        } else{
            setVisible(false)
        }
        
    },[location])

  return showSearch  && visible ? (
     <div className="border-t border-b border-gray-200 bg-gray-50 py-4 mb-2 flex justify-center items-center gap-2">
      
      {/* Search input */}
      <div className="flex items-center bg-white border border-gray-400 rounded-full px-4 py-2 w-80">
        <input
          type="text"
          placeholder="Search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 outline-none bg-inherit text-sm text-gray-700 placeholder-gray-400"
        />
        <FiSearch className="text-gray-500 cursor-pointer" size={18} />
      </div>

      {/* Close icon outside input */}
      <FiX
        className="text-gray-500 cursor-pointer hover:text-black"
        size={20}
        onClick={() => setShowSearch(false)}
      />
    </div>
  ) : null;
}

export default SearchBar;
