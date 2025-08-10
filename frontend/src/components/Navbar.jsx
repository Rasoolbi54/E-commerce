import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { BsPerson } from "react-icons/bs";
import { PiShoppingCartSimple, PiHeartLight } from "react-icons/pi";
import { GoSearch } from "react-icons/go";
import { HiOutlineMenuAlt1 } from "react-icons/hi";
import { IoClose, IoGrid } from "react-icons/io5";
import { shopContext } from "../context/ShopContext";

function Navbar() {
  const [visible, setVisible] = useState(false);
  const [activeLink, setActiveLink] = useState("");
  const {setShowSearch} = useContext(shopContext)

  const navlink = (path) => {
    setActiveLink(path);
    setVisible(false);
  };

  return (
    <div className="relative font-libre">

      {/* DESKTOP NAVBAR */}
      <div className="hidden sm:flex w-full items-center justify-between px-8 py-10">
        
        {/* Logo */}
        <p className="font-extrabold text-[#670D2F] text-2xl">ClothingCloth</p>

        {/* Menu Links */}
        <ul className="flex gap-8 text-gray-700 font-medium">
          {["/", "/collection", "/about", "/contact"].map((path, i) => {
            const labels = ["HOME", "COLLECTION", "ABOUT", "CONTACT"];
            return (
              <NavLink
                to={path}
                key={path}
                className="flex flex-col items-center gap-1"
              >
                <p>{labels[i]}</p>
                <hr className="w-2/4 border-none h-[1.5px] bg-gray-700 hidden" />
              </NavLink>
            );
          })}
        </ul>

        {/* Icons */}
        <div className="flex items-center gap-5">
          <GoSearch className="cursor-pointer" size={25}  onClick={()=>setShowSearch(true)}/>

          {/* Profile Dropdown */}
          <div className="group relative">
            <BsPerson className="cursor-pointer" size={25} />
            <div className="group-hover:block hidden absolute right-0 pt-4 z-10">
              <div className="flex flex-col gap-2 w-36 py-3 px-5 bg-slate-100 text-gray-700 shadow-md">
                <p className="cursor-pointer hover:text-black">My profile</p>
                <p className="cursor-pointer hover:text-black">Orders</p>
                <p className="cursor-pointer hover:text-black">Logout</p>
              </div>
            </div>
          </div>

          {/* Wishlist */}
          <Link to={"/wishlist"} className="relative">
            <PiHeartLight className="cursor-pointer" size={25} />
            <p className="absolute right-[-5px] bottom-0 w-4 text-center leading-4 aspect-square bg-[#670D2F] text-white rounded-full text-[8px] shadow-sm">
              0
            </p>
          </Link>

          {/* Cart */}
          <Link to={"/cart"} className="relative">
            <PiShoppingCartSimple size={25} />
            <p className="absolute right-[-5px] bottom-0 w-4 text-center leading-4 aspect-square bg-[#670D2F] text-white rounded-full text-[8px] shadow-sm">
              0
            </p>
          </Link>
        </div>
      </div>

      {/* MOBILE TOP NAVBAR */}
      <div className="relative flex items-center justify-between py-5 px-4 font-medium sm:hidden">
        <button onClick={() => setVisible(true)}>
          <HiOutlineMenuAlt1 size={25} className="cursor-pointer" />
        </button>
        <p className="font-extrabold text-[#670D2F] text-2xl">ClothingCloth</p>
        <GoSearch className="cursor-pointer" size={25} onClick={()=>setShowSearch(true)} />
      </div>

      {/* MOBILE BOTTOM NAVBAR */}
      <div className="block sm:hidden fixed bottom-0 right-0 w-full font-libre font-bold bg-white h-16 text-black shadow-sm z-50">
        <div className="flex items-center justify-around h-full">
          <Link to={"/"} className="flex flex-col items-center justify-center relative">
            <IoGrid size={24} className="mb-1" />
            <p className="text-[11px]">Home</p>
          </Link>
          <Link to={"/wishlist"} className="flex flex-col items-center justify-center relative">
            <PiHeartLight size={24} className="mb-1" />
            <p className="absolute right-1 top-0 w-4 text-center leading-4 aspect-square bg-[#670D2F] text-white rounded-full text-[8px] shadow-sm">0</p>
            <p className="text-[11px]">Wishlist</p>
          </Link>
          <Link to={"/account"} className="flex flex-col items-center justify-center relative">
            <BsPerson size={24} className="mb-1" />
            <p className="text-[11px]">Account</p>
          </Link>
          <Link to={"/cart"} className="flex flex-col items-center justify-center relative">
            <PiShoppingCartSimple size={24} className="mb-1" />
            <p className="absolute right-[-2px] top-0 w-4 text-center leading-4 aspect-square bg-[#670D2F] text-white rounded-full text-[8px] shadow-sm">0</p>
            <p className="text-[11px]">Cart</p>
          </Link>
        </div>
      </div>

      {/* MOBILE SIDE MENU */}
      <div className={`fixed top-0 bottom-0 left-0 shadow-sm overflow-hidden bg-white transition-all duration-300 ${visible ? "w-[75%]" : "w-0"}`}>
        {visible && (
          <div className="relative p-5">
            <div className="relative bg-gray-200 p-5 flex justify-between items-center">
              <p className="text-black text-lg font-medium">Menu</p>
              <button onClick={() => setVisible(false)} className="absolute top-5 right-5 text-[#670D2F]">
                <IoClose size={25} />
              </button>
            </div>

            {/* Side Menu Links */}
            <ul className="flex flex-col gap-2 mt-10">
              <NavLink
                to="/"
                onClick={() => navlink("/")}
                className={`pb-2 border-b border-gray-300 ${activeLink === "/" ? "bg-black text-white p-2" : "bg-white text-black"}`}
              >
                Shop
              </NavLink>
              <NavLink
                to="/categories"
                onClick={() => navlink("/categories")}
                className={`pb-2 border-b border-gray-300 ${activeLink === "/categories" ? "bg-black text-white p-2" : "bg-white text-black"}`}
              >
                Product
              </NavLink>
              <NavLink
                to="/collection"
                onClick={() => navlink("/collection")}
                className={`pb-2 border-b border-gray-300 ${activeLink === "/collection" ? "bg-black text-white p-2" : "bg-white text-black"}`}
              >
                Collection
              </NavLink>
              <NavLink
                to="/login"
                onClick={() => navlink("/login")}
                className={`pb-2 ${activeLink === "/login" ? "bg-black text-white p-2" : "bg-white text-black"}`}
              >
                Login/Register
              </NavLink>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

export default Navbar;
