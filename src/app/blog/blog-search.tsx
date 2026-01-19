"use client";

import React from 'react';
import Image from 'next/image';

const BlogSearch = () => {
  return (
    <section className="bg-[#f2f2f2] pt-[20px] pb-[10px]">
      <div className="container mx-auto px-[15px] ">
        <div className="flex justify-end">
          <form 
            action="#" 
            method="get" 
            className="search-bar relative flex items-center bg-white border border-[#e0e0e0] rounded-full px-[20px] py-[6px] w-full max-w-[300px] shadow-sm transition-standard hover:border-[#ff5c00]/50 focus-within:border-[#ff5c00] focus-within:ring-1 focus-within:ring-[#ff5c00]/20"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="text"
              name="s"
              placeholder="Search"
              className="w-full bg-transparent border-none outline-none text-[15px] font-body text-[#444444] placeholder-[#888888] py-[2px]"
            />
            <button 
              type="submit" 
              className="ml-2 flex items-center justify-center shrink-0 cursor-pointer p-0 border-none bg-transparent"
              aria-label="Search"
            >
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/search-icon-13.png" 
                alt="Search Icon" 
                width={18} 
                height={18} 
                className="opacity-70 hover:opacity-100 transition-opacity"
              />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BlogSearch;