"use client";

import React, { useState } from "react";
import Image from "next/image";

/**
 * BlogSearchHeader component
 * Clones the sub-header section containing a search input field with a search icon.
 * Primarily used to allow users to filter articles.
 */
const BlogSearchHeader: React.FC = () => {
  const [searchValue, setSearchValue] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Search functionality would be implemented here
    console.log("Searching for:", searchValue);
  };

  return (
    <section className="bg-[#F2F2F2] pt-6 pb-2">
      <div className="container mx-auto  px-6">
        <div className="flex justify-end">
          <form 
            onSubmit={handleSearch}
            className="relative w-full max-w-[218px] group"
          >
            <input
              type="text"
              placeholder="Search"
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="w-full bg-white border border-[#E5E5E5] rounded-[50px] py-[7px] pl-[18px] pr-[45px] text-[14px] leading-tight text-[#333333] placeholder:text-[#666666] focus:outline-none focus:border-brand-orange transition-colors duration-300"
              aria-label="Search articles"
            />
            <button
              type="submit"
              className="absolute right-[12px] top-1/2 -translate-y-1/2 p-1 flex items-center justify-center transition-opacity hover:opacity-80"
            >
              <img
                src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/search-icon-13.png"
                alt="Search"
                width={18}
                height={18}
                className="object-contain"
              />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default BlogSearchHeader;