import React from 'react';
import Image from 'next/image';

/**
 * OfficeGallery Component
 * Clones the tiled gallery displaying interior photos of the office spaces 
 * and team collaboration sessions as seen in the provided screenshots.
 */
const OfficeGallery: React.FC = () => {
  // Provided assets for the office gallery
  const officeImages = [
    {
      src: "https://www.capitalnumbers.com/images/new-contact/office-1.jpg",
      alt: "Capital Numbers Office Team Collaboration",
    },
    {
      src: "https://www.capitalnumbers.com/images/new-contact/office-2.jpg",
      alt: "Capital Numbers Office Interior Space",
    },
    {
      src: "https://www.capitalnumbers.com/images/new-contact/office-3.jpg",
      alt: "Capital Numbers Modern Workspace",
    },
    // Adding duplicates or similar to fill the horizontal strip as seen in the screenshots
    {
      src: "https://www.capitalnumbers.com/images/new-contact/office-1.jpg",
      alt: "Team Meeting at Capital Numbers",
    },
    {
      src: "https://www.capitalnumbers.com/images/new-contact/office-2.jpg",
      alt: "Office Reception Area",
    },
    {
      src: "https://www.capitalnumbers.com/images/new-contact/office-3.jpg",
      alt: "Collaboration Hub",
    },
  ];

  return (
    <section className="w-full bg-white overflow-hidden">
      {/* 
        The gallery is a horizontal strip of images that sits between the 
        "Our Locations" and "We’re a 500+ Team" sections.
      */}
      <div className="flex flex-nowrap w-full overflow-x-auto no-scrollbar">
        {officeImages.map((image, index) => (
          <div 
            key={index} 
            className="flex-shrink-0 relative"
            style={{
              width: '16.666%', // Shows 6 images on large screens as per visual
              minWidth: '280px', // Minimum width for mobile responsiveness
              height: '190px',   // Fixed height following standard strip gallery aesthetics
            }}
          >
            <div className="relative w-full h-full border-r border-white/10 overflow-hidden group">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                priority={index < 3}
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 768px) 280px, 16vw"
              />
              {/* Subtle overlay on hover */}
              <div className="absolute inset-0 bg-brand-navy/0 group-hover:bg-brand-navy/10 transition-colors duration-300" />
            </div>
          </div>
        ))}
      </div>

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </section>
  );
};

export default OfficeGallery;