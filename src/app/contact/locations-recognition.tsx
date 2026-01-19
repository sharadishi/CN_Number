import React from 'react';
import Image from 'next/image';

const LocationsRecognition = () => {
  return (
    <section className="w-full flex flex-col lg:flex-row min-h-[600px] border-t border-[#e5e5e5]">
      {/* Left Panel: Recognition */}
      <div className="w-full lg:w-[42%] bg-white px-6 py-16 lg:px-[8%] lg:py-20 flex flex-col items-center lg:items-start text-center lg:text-left">
        <h2 className="font-display text-[22px] lg:text-[24px] font-bold text-[#333333] leading-[1.3] mb-4">
          Where Excellence Meets Recognition
        </h2>
        <div className="w-[40px] h-[3px] bg-[#72bf44] mb-6"></div>
        <p className="text-[14px] lg:text-[16px] text-[#4a4a4a] leading-[1.6] mb-8 max-w-[400px]">
          Consistently Recognized as an Industry Leader for Our Commitment to Excellence. Join Our Journey of Distinction
        </p>

        {/* Badges Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-6 items-center">
          <div className="flex justify-center lg:justify-start">
            <img 
              src="https://www.capitalnumbers.com/images/new-contact/nasscom-logo.png" 
              alt="Nasscom 2025 Awards" 
              className="h-auto w-full max-w-[120px]"
            />
          </div>
          <div className="flex justify-center lg:justify-start">
            <img 
              src="https://www.capitalnumbers.com/images/new-contact/clutch-1000.png" 
              alt="Clutch 1000" 
              className="h-auto w-full max-w-[100px]"
            />
          </div>
          <div className="flex justify-center lg:justify-start">
            <img 
              src="https://www.capitalnumbers.com/images/new-contact/iso-9001.png" 
              alt="ISO 9001 & 27001" 
              className="h-auto w-full max-w-[100px]"
            />
          </div>
          <div className="flex justify-center lg:justify-start">
            <img 
              src="https://www.capitalnumbers.com/images/new-contact/soc2-type2.png" 
              alt="SOC 2 Type II" 
              className="h-auto w-full max-w-[110px]"
            />
          </div>
          <div className="flex justify-center lg:justify-start">
            <div className="text-[12px] font-bold text-gray-400">
               <span className="block border-b border-gray-200 pb-1 mb-1">TIMES</span>
               <span className="text-[8px]">BUSINESS AWARDS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Our Locations */}
      <div className="w-full lg:w-[58%] bg-[#3359b2] px-6 py-16 lg:px-[6%] lg:py-20 text-white relative">
        <h3 className="font-display text-[28px] lg:text-[36px] font-bold mb-12">
          Our Locations
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-12 gap-x-12">
          {/* INDIA */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center space-x-3 mb-2">
              <span className="text-[20px]">🇮🇳</span>
              <h4 className="font-bold text-[18px] tracking-wide uppercase">INDIA</h4>
            </div>
            <div className="space-y-6">
              <div>
                <p className="text-[#ffffff] text-[14px] leading-relaxed opacity-90 mb-2">
                  Mani Casadona, Unit No 8E4, Action Area #2 F, New Town, Kolkata 700156, West Bengal, India
                </p>
                <a href="tel:+913367992222" className="text-[14px] font-bold hover:underline decoration-white underline-offset-4">
                  +91 33 6799 2222
                </a>
              </div>
              <div>
                <p className="text-[#ffffff] text-[14px] leading-relaxed opacity-90 mb-2">
                  Gsc Towers, Plot B, Delhi - Jaipur Expy, South City, Block A, Saini Khera Village, Sector 30, Gurugram, Haryana 122001
                </p>
                <a href="tel:+916293262932" className="text-[14px] font-bold hover:underline decoration-white underline-offset-4">
                  +91 62932 62932
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            {/* USA */}
            <div className="flex flex-col space-y-4">
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-[20px]">🇺🇸</span>
                <h4 className="font-bold text-[18px] tracking-wide uppercase">USA</h4>
              </div>
              <p className="text-[#ffffff] text-[14px] opacity-90 mb-2">
                548 Market St San Francisco, CA 94104
              </p>
              <a href="tel:+15102144031" className="text-[14px] font-bold hover:underline decoration-white underline-offset-4">
                +1 510 214 4031
              </a>
            </div>

            {/* NETHERLANDS */}
            <div className="flex flex-col space-y-4">
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-[20px]">🇳🇱</span>
                <h4 className="font-bold text-[18px] tracking-wide uppercase">NETHERLANDS</h4>
              </div>
              <p className="text-[#ffffff] text-[14px] opacity-90 mb-2">
                Sarphati Plaza, Rhijnspoorplein 10-38, Amsterdam, 1018 TX
              </p>
              <a href="tel:+31858883810" className="text-[14px] font-bold hover:underline decoration-white underline-offset-4">
                +31 85 888 3810
              </a>
            </div>
          </div>

          <div className="space-y-12">
            {/* UK */}
            <div className="flex flex-col space-y-4">
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-[20px]">🇬🇧</span>
                <h4 className="font-bold text-[18px] tracking-wide uppercase">UK</h4>
              </div>
              <a href="tel:+447367642930" className="text-[14px] font-bold hover:underline decoration-white underline-offset-4">
                +44 7367 642930
              </a>
            </div>

            {/* AUS */}
            <div className="flex flex-col space-y-4">
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-[20px]">🇦🇺</span>
                <h4 className="font-bold text-[18px] tracking-wide uppercase">AUS</h4>
              </div>
              <a href="tel:+61247053004" className="text-[14px] font-bold hover:underline decoration-white underline-offset-4">
                +61 2 4705 3004
              </a>
            </div>
          </div>

          <div className="space-y-12">
            {/* Singapore */}
            <div className="flex flex-col space-y-4">
              <div className="flex items-center space-x-3 mb-2">
                <span className="text-[20px]">🇸🇬</span>
                <h4 className="font-bold text-[18px] tracking-wide uppercase">Singapore</h4>
              </div>
              <a href="tel:+6531583515" className="text-[14px] font-bold hover:underline decoration-white underline-offset-4">
                +65 3158 3515
              </a>
            </div>
          </div>
        </div>

        {/* Subtle separator for mobile split view if needed */}
        <div className="absolute left-0 top-0 w-full h-[1px] bg-white opacity-10 lg:hidden"></div>
      </div>
    </section>
  );
};

export default LocationsRecognition;