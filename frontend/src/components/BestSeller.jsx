import React, { useContext, useEffect, useState } from 'react'
import { shopContext } from '../context/ShopContext'
import { MdOutlineArrowRightAlt } from "react-icons/md";
import ProductItem from './ProductItem';


function BestSeller() {

    const {products} = useContext(shopContext);
    const [bestSeller , setBestSeller] = useState([]);

    useEffect(()=>{
        const bestProduct = products.filter((item)=>item.bestseller);
        setBestSeller(bestProduct.slice(0,5));
    },[products]);
  return (
    <div className='my-10 '>
      <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="w-10 h-[2px] bg-gray-700" />
      
              <p className="text-lg sm:text-xl md:text-2xl font-poppins font-semibold whitespace-nowrap">
               Best Seller
              </p>
      
              <div className="w-10 h-[2px] bg-gray-700" />
      
              <p className="flex-1 text-center text-xs font-libre italic sm:text-sm md:text-base text-gray-600">
                Our Best Sellers
              </p>
      
              <button className="border border-black px-4 py-2 rounded-full flex items-center gap-1 hover:bg-black hover:text-white transition">
                View All <MdOutlineArrowRightAlt size={20} />
              </button>
            </div>


            {/* rendering products */}

            <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4 gap-y-6'>
                {
                    bestSeller.map((item , index)=>(
                        <ProductItem key={index} id={item._id} name={item.name} price={item.price} image={item.image}/>
                    ))
                }

            </div>
    </div>
  )
}

export default BestSeller
