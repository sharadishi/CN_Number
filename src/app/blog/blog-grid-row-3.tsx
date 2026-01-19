import React from 'react';
import Image from 'next/image';

const BlogGridRow3 = () => {
  const blogPosts = [
    {
      title: "Top 10 AI Development Companies for Your Custom Software Project",
      excerpt: "The AI question has changed: It’s no longer “Should we use it?” but “Who can build it right?” Whether it’s adding intelligent search to your platform, automating document processing, personalizing user journeys, or building an AI-powered product from scratch, the execution matters as much as the idea. And execution is where the right development partner ...",
      author: {
        name: "Shubendu Biswas",
        role: "",
        avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/Ipsita-Rout-150x150-6.jpg" // Using available asset as placeholder for consistent styling
      },
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_-Top-10-AI-Development-Companies-f-8.png",
      link: "#"
    },
    {
      title: "Full Stack Development in the Age of AI: Building Intelligent Applications",
      excerpt: "The landscape of full-stack development has shifted considerably over the past two years. What started as experimental integrations of machine learning models has evolved into a fundamental rethinking of how we architect and build applications. I’ve spent the better part of eighteen months working with teams transitioning from traditional full-stack patterns to AI-enhanced architectures, and ...",
      author: {
        name: "Ipsita Rout",
        role: "",
        avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/Ipsita-Rout-150x150-6.jpg"
      },
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_-Full-Stack-Development-in-the-Age-9.png",
      link: "#"
    },
    {
      title: "Capital Numbers at Web Summit 2025: Building Global Partnerships in Lisbon",
      excerpt: "The Capital Numbers team has just wrapped up an inspiring week at Web Summit Lisbon 2025, one of the world’s largest and most influential technology conferences. Held from November 10–13, 2025, the event brought together thousands of innovators, entrepreneurs, and global leaders to discuss the future of technology, digital transformation, and business growth. Key Highlights ...",
      author: {
        name: "Ani Ray",
        role: "Content Editor",
        avatar: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/Ipsita-Rout-150x150-6.jpg" // Using available asset as placeholder for consistent styling
      },
      image: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_Websummit-2025_Lisbon-1-10.png",
      link: "#"
    }
  ];

  return (
    <section className="bg-[#f2f2f2] py-[30px]">
      <div className="container mx-auto px-[15px] ">
        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {blogPosts.map((post, index) => (
            <article 
              key={index} 
              className="blog-card flex flex-col bg-white shadow-[0_4px_15px_rgba(0,0,0,0.05)] transition-standard hover:-translate-y-[5px]"
            >
              <div className="blog-card-image relative w-full  overflow-hidden rounded-t-[8px]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
              </div>

              <div className="p-[20px] md:p-[30px] flex flex-col flex-grow">
                {/* Author Section */}
                <div className="flex items-center gap-[12px] mb-[15px]">
                  <div className="relative w-[32px] h-[32px] overflow-hidden rounded-full border border-[#e0e0e0]">
                    <img
                      src={post.author.avatar}
                      alt={post.author.name}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <span className="author-name block text-[#52b052] font-display font-semibold text-[13px] leading-[1.2]">
                      {post.author.name}
                    </span>
                    {post.author.role && (
                      <span className="meta-info block text-[#444444] opacity-80 text-[11px] leading-tight">
                        {post.author.role}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-display font-bold text-[20px] leading-[1.4] text-[#222222] mb-[15px] min-h-[56px]">
                  <a href={post.link} className="hover:text-brand-orange">
                    {post.title}
                  </a>
                </h3>
                
                <p className="font-body text-[15px] leading-[1.6] text-[#444444] line-clamp-6 mb-[20px] flex-grow">
                  {post.excerpt}
                </p>

                <a 
                  href={post.link} 
                  className="read-more mt-auto self-start text-[#52b052] font-display font-bold text-[12px] uppercase tracking-[0.05em] hover:opacity-80 transition-standard"
                >
                  READ MORE
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Load More Button */}
        <div className="flex justify-center mt-[50px] md:mt-[60px] pb-[30px]">
          <button 
            className="btn-primary w-full max-w-[340px] h-[55px] bg-[#ff5c00] hover:bg-[#e65200] text-white font-display font-semibold text-[16px] uppercase tracking-[0.05em] rounded-[5px] transition-standard cursor-pointer flex items-center justify-center"
            type="button"
          >
            CLICK TO LOAD MORE
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogGridRow3;