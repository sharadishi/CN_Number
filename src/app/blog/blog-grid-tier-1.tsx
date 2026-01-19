import React from 'react';
import Image from 'next/image';

const BlogGridTier1 = () => {
  const posts = [
    {
      thumbnail: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_Top-API-Trends-to-Watch-in-2026_Se-2.png",
      authorImg: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/Shubendu-Biswas-150x150-1.jpeg",
      authorName: "Shubendu Biswas",
      authorRole: "",
      title: "Top API Trends to Watch in 2026: Security, AI & Governance",
      excerpt: "APIs sit quietly in the background of almost every digital thing you use — payments, logins, deliveries, health apps, banking, you name it. If your business builds or uses software, you’re already relying on APIs more than you realize. But the way APIs are designed, secured, and managed is changing fast. In 2026, it’s not …",
      link: "#"
    },
    {
      thumbnail: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_How-US-SMEs-Can-Reduce-Software-De-3.png",
      authorImg: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/aniruddh-bhattacharya-150x150-2.jpg",
      authorName: "Aniruddh Bhattacharya",
      authorRole: "",
      title: "How US SMEs Can Reduce Software Development Costs by 30–50% with Indian Teams",
      excerpt: "For most US small and mid-sized businesses, software development has quietly become one of the biggest and fastest-rising operational expenses. Developer salaries climb every year, hiring is slow and competitive, and projects that should feel simple end up requiring a dozen specialized skills. The result? Higher costs, longer timelines, and frustrated internal teams. Yet there’s …",
      link: "#"
    },
    {
      thumbnail: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_Django-for-E-commerce_When-to-Choo-4.png",
      authorImg: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/subhajit-das-3.png",
      authorName: "Subhajit Das",
      authorRole: "Delivery Manager",
      title: "Django for E-commerce: When to Choose It Over Shopify or Magento",
      excerpt: "Choosing the right technology for your online store is a big decision. It affects how fast you can launch, how easily you can grow, and how much control you have over your business. Many brands start with popular platforms like Shopify or Magento. They are well-known and trusted, making it easy to go live quickly. …",
      link: "#"
    }
  ];

  return (
    <section className="bg-[#F2F2F2] py-10 md:py-16">
      <div className="container mx-auto px-4 md:px-6 ">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {posts.map((post, index) => (
            <div 
              key={index} 
              className="bg-white rounded-[8px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.05)] flex flex-col h-full"
            >
              {/* Thumbnail */}
              <div className="relative aspect-[16/9] w-full">
                <a href={post.link} className="block w-full h-full">
                  <img
                    src={post.thumbnail}
                    alt={post.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </a>
              </div>

              {/* Card Content */}
              <div className="p-[25px] flex flex-col flex-grow">
                {/* Author Info */}
                <div className="flex items-center gap-3 mb-[15px]">
                  <div className="relative w-[35px] h-[35px] overflow-hidden rounded-full">
                    <img
                      src={post.authorImg}
                      alt={post.authorName}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[13px] font-semibold text-[#3C835D] leading-tight font-body">
                      {post.authorName}
                    </span>
                    {post.authorRole && (
                      <span className="text-[11px] text-[#666666] leading-tight font-body">
                        {post.authorRole}
                      </span>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-[22px] font-bold text-[#00234B] leading-[1.3] mb-[15px] font-display">
                  <a href={post.link} className="hover:text-[#FF5E00] transition-colors duration-300">
                    {post.title}
                  </a>
                </h3>

                {/* Excerpt */}
                <p className="text-[16px] text-[#666666] leading-[1.6] mb-6 font-body flex-grow">
                  {post.excerpt}
                </p>

                {/* Read More Link */}
                <div className="mt-auto">
                  <a 
                    href={post.link} 
                    className="text-[13px] font-bold text-[#3C835D] uppercase tracking-[0.05em] hover:underline decoration-2 underline-offset-4 transition-all duration-300 font-body"
                  >
                    READ MORE
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogGridTier1;