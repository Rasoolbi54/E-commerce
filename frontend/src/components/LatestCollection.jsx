import React, { useContext, useEffect, useState } from "react";
import { shopContext } from "../context/ShopContext";
import { MdOutlineArrowRightAlt } from "react-icons/md";
import ProductItem from "./ProductItem";

function LatestCollection() {
  const { products } = useContext(shopContext);
  const [latest , setLatest] = useState([]);

  useEffect(()=>{
     setLatest(products.slice(0,10));
  },[])

  console.log(products);

  return (
    <div className="pt-10 ">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="w-10 h-[2px] bg-gray-700" />

        <p className="text-lg sm:text-xl md:text-2xl font-poppins font-semibold whitespace-nowrap">
          Latest Collection
        </p>

        <div className="w-10 h-[2px] bg-gray-700" />

        <p className="flex-1 text-center text-xs font-libre italic sm:text-sm md:text-base text-gray-600">
          Have a look at our latest collection
        </p>

        <button className="border border-black px-4 py-2 rounded-full flex items-center gap-1 hover:bg-black hover:text-white transition">
          View All <MdOutlineArrowRightAlt size={20} />
        </button>
      </div>




      {/* rendering products */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 gap-y-6">
         {
            latest.map((item,index)=>(
               
                    <ProductItem  key={index} id={item._id} name={item.name} image={item.image} price={item.price}/>
             
            ))
         }
      </div>
    </div>
  );
}

export default LatestCollection;
