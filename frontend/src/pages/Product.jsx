import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { shopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";

function Product() {
  const { productId } = useParams();
  const { products, currency } = useContext(shopContext);
  const [productDetails, setProductDetails] = useState(null);
  const [image, setImage] = useState("");
  const [size, setSize] = useState("");

  useEffect(() => {
    const foundProduct = products.find((item) => item._id === productId);
    if (foundProduct) {
      setProductDetails(foundProduct);
      setImage(foundProduct.image[0]);
    }
  }, [productId, products]);

  if (!productDetails) {
    return <div className="opacity-0"></div>;
  }

  return (
    <div className="border-t-2 border-gray-100 pt-10 mb-20 transition-opacity ease-in duration-500 opacity-100">
      <div className="flex flex-col sm:flex-row gap-8 sm:gap-12">
        {/* Images Section */}
        <div className="flex-1 flex flex-col sm:flex-row gap-3">
          {/* Desktop thumbnails */}
          <div className="hidden sm:flex flex-col items-start sm:w-[18%]">
            {productDetails.image.map((item, index) => (
              <img
                key={index}
                src={item}
                alt=""
                className="w-full mb-3 cursor-pointer border border-transparent hover:border-gray-300"
                onClick={() => setImage(item)}
              />
            ))}
          </div>

          {/* Main Image */}
          <div className="w-full sm:w-[80%] flex flex-col items-center">
            <img src={image} alt="" className="w-full h-auto" />

            {/* Mobile thumbnails */}
            {/* Mobile thumbnails */}
            <div className="flex sm:hidden gap-3 mt-4 overflow-x-auto w-full">
              {productDetails.image.map((item, index) => (
                <img
                  key={index}
                  src={item}
                  alt=""
                  className="w-20 h-auto flex-shrink-0 cursor-pointer border border-transparent hover:border-gray-300"
                  onClick={() => setImage(item)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="flex-1">
          <h1 className="font-medium text-2xl mt-2 font-poppins">
            {productDetails.name}
          </h1>

          {/* Ratings */}
          <div className="flex items-center gap-1 mt-2">
            {[...Array(4)].map((_, i) => (
              <img key={i} src={assets.star_icon} alt="" className="w-3.5" />
            ))}
            <img src={assets.star_dull_icon} alt="" className="w-3.5" />
            <p className="pl-2">{122}</p>
          </div>

          {/* Price */}
          <p className="mt-5 text-3xl font-medium">
            {currency}
            {productDetails.price}
          </p>

          {/* Description */}
          <p className="mt-5 text-gray-700 md:w-4/5 font-libre">
            {productDetails.description}
          </p>

          {/* Size Selector */}
          <div className="flex flex-col gap-4 my-8">
            <p>Select Size</p>
            <div className="flex gap-2 flex-wrap">
              {productDetails.sizes.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSize(item)}
                  className={`border py-2 px-4 transition-colors ${
                    item === size
                      ? "bg-black text-white"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Add to Cart */}
          <button className="bg-black text-white py-3 px-8 text-sm active:bg-gray-700">
            ADD TO CART
          </button>

          {/* Extra Info */}
          <hr className="mt-8 sm:w-4/5" />
          <div className="text-sm font-libre text-gray-500 mt-5 flex flex-col gap-1">
            <p>100% original product</p>
            <p>Cash on delivery is available on this product</p>
            <p>Easy return and exchange policy within 7 days.</p>
          </div>
        </div>
      </div>

      {/* product discription & reviews */}

      <div className="mt-20 font-poppins">
        <div className="flex">
          <b className="border border-gray-400 px-5 py-3 text-sm ">
            Description
          </b>
          <p className="border border-gray-400 px-5 py-3 text-sm">
            Reviews {122}
          </p>
        </div>

        <div className="flex flex-col gap-4 border border-gray-400 py-6 px-6 text-sm text-gray-500">
          <p>
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Neque hic
            ipsa quia aliquid iure, explicabo voluptas ducimus perspiciatis!
            Officia itaque delectus commodi minima nihil necessitatibus
            quibusdam maiores distinctio cumque nemo.
          </p>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nobis,
            porro, consequatur repellendus aspernatur distinctio est impedit
            dolorem temporibus repellat sed, quo perspiciatis. Iusto sunt
            repudiandae veniam consequuntur voluptas ipsam eum.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Product;
