"use client";
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
var navlinks={
    "Home":"/",
    "About":"/about",
    "Contact":"/contact"
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className="w-full h-16 bg-gradient-to-r from-pink-800 via-purple-800 to-purple-800 flex items-center justify-between px-6 shadow-lg fixed top-0 left-0 z-50">
        {/* Logo + Text */}
        <div className="flex  items-center sm:flex-row sm:items-center sm:space-x-2">
  <Image 
    src="/logo.png" 
    alt="Logo" 
    width={70} 
    height={70} 
    className="object-contain"
  />
  <span className=" pl-3 text-xl font-bold text-white sm:text-lg">
   <p className="logo-text text-2xl font-bold">HomeMade Bites</p>
  </span>
</div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-white font-medium">
            {navlinks && Object.keys(navlinks).map((link)=>(
                <li key={link} className="hover:text-purple-300 cursor-pointer transition-colors">
                <Link href={navlinks[link]}>{link}</Link>
              </li>
            ))}
          
          
        </ul>

        {/* Desktop Button */}
        <div className="hidden md:flex">
          <button className="bg-gradient-to-r from-purple-600 to-black text-white px-6 py-2 rounded-full shadow-md hover:scale-105 transition-transform">
            Login
          </button>
        </div>

        {/* Mobile Hamburger */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setOpen(!open)}>
            {open ? (
              <XMarkIcon className="w-7 h-7 text-white transition-transform duration-300" />
            ) : (
              <Bars3Icon className="w-7 h-7 text-white transition-transform duration-300" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu (Slide Down) */}
      <div
        className={`md:hidden bg-gradient-to-b from-purple-900 to-black text-white flex flex-col items-center space-y-6 py-6 absolute top-16 left-0 w-full transition-all duration-500 ${
          open
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-10 pointer-events-none"
        }`}
      >
        <a href="#" className="hover:text-purple-300 text-lg transition-colors">
          Home
        </a>
        <a href="#" className="hover:text-purple-300 text-lg transition-colors">
          About
        </a>
        <a href="#" className="hover:text-purple-300 text-lg transition-colors">
          Contact
        </a>
        <button className="bg-gradient-to-r from-purple-600 to-black text-white px-6 py-2 rounded-full shadow-md hover:scale-105 transition-transform">
          Login
        </button>
      </div>
    </>
  );
}

export default Navbar;
