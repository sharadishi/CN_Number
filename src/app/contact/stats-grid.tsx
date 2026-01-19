import React from 'react';
import Image from 'next/image';

const StatsGrid = () => {
  const stats = [
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#72BF44" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
          <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
        </svg>
      ),
      label: "Public Listed",
      subLabel: "BSE",
      count: "IPO",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#72BF44" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
        </svg>
      ),
      label: "2012",
      subLabel: "Established",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#72BF44" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
          <circle cx="9" cy="7" r="4"></circle>
          <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
          <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
        </svg>
      ),
      label: "500+",
      subLabel: "Skilled Employees",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#72BF44" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
          <path d="M2 17l10 5 10-5"></path>
          <path d="M2 12l10 5 10-5"></path>
        </svg>
      ),
      label: "50+",
      subLabel: "Technologies Supported",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#72BF44" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10"></circle>
          <line x1="12" y1="8" x2="12" y2="16"></line>
          <line x1="8" y1="12" x2="16" y2="12"></line>
        </svg>
      ),
      label: "250+",
      subLabel: "Clients Worldwide",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#72BF44" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
      ),
      label: "50+",
      subLabel: "Awards in the Last 12 Years",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#72BF44" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="9" y1="3" x2="9" y2="21"></line>
        </svg>
      ),
      label: "02",
      subLabel: "Development Centers",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#72BF44" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M23 6l-9.5 9.5-5-5L1 18"></path>
          <polyline points="17 6 23 6 23 12"></polyline>
        </svg>
      ),
      label: "30+%",
      subLabel: "YOY Organic Revenue Growth",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#72BF44" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="8" r="7"></circle>
          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline>
        </svg>
      ),
      label: "300+",
      subLabel: "Five Star Reviews",
      title: "Five Star",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#72BF44" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        </svg>
      ),
      label: "ISO 9001 & ISO 27001",
      subLabel: "Certified",
    },
    {
      icon: (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#72BF44" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
          <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
      ),
      label: "SOC 2 Type II",
      subLabel: "Certified",
    },
  ];

  const partners = [
    {
      name: "Salesforce",
      logo: "https://www.capitalnumbers.com/images/new-contact/salesforce-logo.svg",
      role: "Partner",
    },
    {
      name: "Adobe",
      logo: "https://www.capitalnumbers.com/images/new-contact/adobe-logo.svg",
      role: "Partner",
    },
    {
      name: "Microsoft",
      logo: "https://www.capitalnumbers.com/images/new-contact/microsoft-logo.svg",
      role: "Partner",
    },
  ];

  return (
    <section className="bg-white py-[80px] font-sans">
      <div className="container mx-auto px-4 max-w-[1140px]">
        {/* Header Section */}
        <div className="mb-16">
          <div className="flex mb-6">
            <div className="w-12 h-1 bg-[#FC610E] mr-2"></div>
            <div className="w-4 h-1 bg-[#72BF44]"></div>
          </div>
          <h2 className="text-[#333333] text-[28px] md:text-[36px] font-extrabold leading-[1.25] mb-6 max-w-[900px]">
            We&apos;re a 500+ Team of Proven AI, Cloud, Web, Mobile, UI/UX, and Custom Software Experts Trusted by Fortune 500s and Ambitious Startups Like You.
          </h2>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 border-t border-l border-[#e5e5e5]">
          {stats.map((stat, idx) => (
            <div 
              key={idx} 
              className="p-6 border-r border-b border-[#e5e5e5] h-full flex flex-col justify-between min-h-[160px]"
            >
              <div className="mb-4">
                {stat.icon}
              </div>
              <div>
                <div className="flex items-center gap-1">
                    {stat.count && <span className="text-[12px] font-bold text-[#4A4A4A] border border-[#4A4A4A] px-1 rounded-sm leading-tight">{stat.count}</span>}
                    <h4 className="text-[#333333] text-[20px] font-extrabold leading-tight">
                        {stat.label}
                    </h4>
                </div>
                {stat.title && <div className="text-[#333333] text-[20px] font-extrabold leading-tight">{stat.title}</div>}
                <p className="text-[#4A4A4A] text-[14px] font-medium leading-[1.4] mt-1">
                  {stat.subLabel}
                </p>
              </div>
            </div>
          ))}

          {/* Partner Logos */}
          {partners.map((partner, idx) => (
            <div 
              key={idx} 
              className="p-6 border-r border-b border-[#e5e5e5] h-full flex flex-col justify-between min-h-[160px]"
            >
              <div className="mb-4 flex items-center h-[48px]">
                <Image 
                  src={partner.logo} 
                  alt={partner.name} 
                  width={120} 
                  height={40} 
                  className="object-contain"
                />
              </div>
              <div>
                <h4 className="text-[#333333] text-[20px] font-extrabold leading-tight">
                  {partner.name}
                </h4>
                <p className="text-[#4A4A4A] text-[14px] font-medium leading-[1.4] mt-1">
                  {partner.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsGrid;