import React, { useContext } from 'react'
import { shopContext } from '../context/ShopContext'
import { Link } from 'react-router-dom';

function ProductItem({id,image,price,name}) {
    const {currency} = useContext(shopContext);
  return (
   <div className="pt-5 font-libre">
  <Link to={`/product/${id}`} className="text-gray-700 cursor-pointer">
    <div className="overflow-hidden">
      <img
        src={image[0]}
        alt={name}
        className="transition-transform duration-300 ease-in-out hover:scale-110"
      />
     
    </div>
     <p className='mt-2'>ClothingCloth</p>
     <p className="text-xs pt-2">{name}</p>
      <p className="text-xs pt-2">
        {currency}
        {price}
      </p>
  </Link>
</div>

  )
}

export default ProductItem
