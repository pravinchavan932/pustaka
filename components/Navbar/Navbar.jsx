"use client"
import React, { useState, useEffect, useRef } from 'react';
import { IoMdSearch } from 'react-icons/io';
import { FaCompass, FaPenNib, FaUser } from 'react-icons/fa';
import { LuSearch } from "react-icons/lu";
import Image from 'next/image';
import logo from '@/public/log.svg';
import Link from 'next/link';

const Logo = () => (
  <Link href="/"> 
    <Image
      src={logo}
      alt="Company Logo"
      width={200}
      height={100}
      className="rounded" // Your styles will still apply
      priority={true}
    />
  </Link>
);

const Navbar = () => {
  // --- State to control search mode ---
  const [isSearchActive, setIsSearchActive] = useState(false);
  // --- Ref for the search input to focus it ---
  const searchInputRef = useRef(null);

  // --- Handlers to toggle search mode ---
  const showSearch = () => setIsSearchActive(true);
  const hideSearch = () => setIsSearchActive(false);

  // --- Effect to focus the input when search becomes active ---
  useEffect(() => {
    if (isSearchActive && searchInputRef.current) {
      // A small delay ensures the transition is visible before focus
      setTimeout(() => {
        searchInputRef.current.focus();
      }, 300); // Match this with transition duration
    }
  }, [isSearchActive]);

  return (
    <>
      {/* TOP BAR
        - This container is always sticky.
        - Its CONTENT changes based on `isSearchActive`.
      */}
      <nav className="bg-gray-900 text-white sticky top-0 z-40">
        <div className="container mx-auto px-4">
          {/* Container is now relative 
            to manage the two states fading/sliding over each other.
          */}
          <div className="flex justify-between items-center h-[56px] relative">

            {/* --- 2. NORMAL NAVBAR (Inactive) --- */}
            {/* This layer is on the bottom. It fades out and slides left. */}
            <div className={`
              flex justify-between items-center w-full absolute top-0 left-0 h-full
              transition-all duration-300 ease-in-out
              ${isSearchActive ? 'opacity-0 -translate-x-4 pointer-events-none' : 'opacity-100 translate-x-0'}
            `}>
              {/* 2a. LOGO (Always Visible in normal mode) */}
              <a href="#">
                <Logo />
              </a>

              {/* 2b. DESKTOP-ONLY NAVIGATION (Hidden on Mobile) */}
              <div className="hidden sm:flex gap-8 items-center">
                {/* Desktop Links */}
                <ul className="flex gap-6 items-center">
                  <li>
                    <a href="#" className="cursor-pointer hover:text-gray-300">
                      Category
                    </a>
                  </li>
                  <li>
                    <a href="#" className="cursor-pointer hover:text-gray-300">
                      Write
                    </a>
                  </li>
                  {/* DESKTOP SEARCH TRIGGER */}
                  <li>
                    <button
                      onClick={showSearch} // Click to activate search
                      className="bg-gray-700/50 px-4 py-2 rounded-2xl text-sm text-gray-400 flex items-center gap-2"
                    >
                      Search
                      <IoMdSearch className="text-gray-400" />
                    </button>
                  </li>
                </ul>

                {/* Desktop Auth Buttons */}
                <ul className="flex gap-4 items-center">
                  <li>
                    <a href="#" className="flex flex-col items-center text-xs text-gray-300 hover:text-white">
                      <FaUser className="w-5 h-5 mb-1" />
                      Guest Profile
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* --- 1. FULL-WIDTH SEARCH BAR (Active) --- */}
            {/* This layer is on top. It fades in and slides from the right. */}
            <div className={`
              flex items-center w-full h-full absolute top-0 left-0
              transition-all duration-300 ease-in-out
              ${isSearchActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}
            `}>
              <LuSearch className="w-5 h-5 text-gray-400" />
              <input
                ref={searchInputRef} // Attach the ref here
                type="search"
                name="search"
                id="search-active"
                placeholder="Search all games..."
                className="flex-grow bg-transparent px-4 text-white placeholder-gray-400 outline-none focus:outline-none"
                onBlur={hideSearch} // Optional: hide search when user clicks away
              />
              <button
                onClick={hideSearch}
                className="text-sm text-gray-300 hover:text-white"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* MOBILE-ONLY BOTTOM NAVIGATION
        - This entire nav is HIDDEN when `isSearchActive` is true
        - We use translate-y to slide it off-screen.
      */}
      <nav className={`
        fixed bottom-0 left-0 w-full bg-gray-900 text-white p-3 z-50 sm:hidden
        transition-transform duration-300 ease-in-out
        ${isSearchActive ? 'translate-y-full' : 'translate-y-0'}
      `}>
        <ul className="flex justify-around items-center">
          {/* Mobile "Explore" */}
          <li>
            <a href="#" className="flex flex-col items-center text-xs text-gray-300 hover:text-white">
              <FaCompass className="w-5 h-5 mb-1" />
              Category
            </a>
          </li>

          {/* MOBILE SEARCH TRIGGER */}
          <li>
            {/* Changed from <a> to <button> for accessibility */}
            <button
              type="button"
              onClick={showSearch} // Click to activate search
              className="flex flex-col items-center text-xs text-gray-300 hover:text-white"
            >
              <LuSearch className="w-5 h-5 mb-1" />
              Search
            </button>
          </li>

          {/* Mobile "Write" */}
          <li>
            <a href="#" className="flex flex-col items-center text-xs text-gray-300 hover:text-white">
              <FaPenNib className="w-5 h-5 mb-1" />
              Write
            </a>
          </li>

          {/* Mobile "Profile" */}
          <li>
            <a href="#" className="flex flex-col items-center text-xs text-gray-300 hover:text-white">
              <FaUser className="w-5 h-5 mb-1" />
              Guest Profile
            </a>
          </li>
        </ul>
      </nav>
    </>
  );
};

export default Navbar;
