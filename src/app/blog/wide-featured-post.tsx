import React from 'react';
import Image from 'next/image';

const WideFeaturedPost = () => {
  return (
    <section className="bg-[#f2f2f2] py-[30px]">
      <div className="container px-[15px] mx-auto ">
        <div className="bg-white overflow-hidden shadow-[0_4px_15px_rgba(0,0,0,0.05)] flex flex-col lg:flex-row min-h-[420px]">
          {/* Text Content Area */}
          <div className="w-full lg:w-[42%] p-[30px] lg:p-[45px] flex flex-col justify-center">
            {/* Author Info */}
            <div className="flex items-center gap-[12px] mb-[20px]">
              <div className="w-[35px] h-[35px] rounded-full overflow-hidden shrink-0">
                <img
                  src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/Giri-Orsu-Image-1-150x150-5.jpg"
                  alt="Giri Orsu"
                  width={35}
                  height={35}
                  className="object-cover"
                />
              </div>
              <span className="text-[#52B052] font-display font-semibold text-[13px] leading-[1.2]">
                Giri Orsu
              </span>
            </div>

            {/* Title */}
            <h2 className="text-[#222222] font-display font-bold text-[22px] lg:text-[24px] leading-[1.3] mb-[15px]">
              The Role of DevOps in Full Stack Development
            </h2>

            {/* Excerpt */}
            <p className="text-[#444444] font-body text-[15px] leading-[1.6] mb-[20px]">
              The software industry is undergoing a significant transformation driven by the demand for faster releases, higher reliability, and seamless user experiences. Full Stack Development has played a central role in this shift by enabling developers to work across both frontend and backend layers of an application. However, as applications scale and environments become more dynamic, ...
            </p>

            {/* Read More Link */}
            <div>
              <a
                href="#"
                className="text-[#52B052] font-display font-bold text-[12px] uppercase tracking-[0.05em] inline-block transition-opacity duration-300 hover:opacity-80"
              >
                READ MORE
              </a>
            </div>
          </div>

          {/* Image Area */}
          <div className="w-full lg:w-[58%] relative min-h-[300px] lg:min-h-full">
            <img
              src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/24_In-House-Banner_The-Role-of-DevOps-in-Full-Stac-7.png"
              alt="The Role of DevOps in Full Stack Development"
              
              className="object-cover"
            //   priority
            />
            {/* Dark overlay for text clarity on image if needed (though the original uses a custom graphic with embedded text) */}
            <div className="absolute inset-0 bg-black/5 pointer-events-none"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WideFeaturedPost; 