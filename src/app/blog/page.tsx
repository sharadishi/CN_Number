import AwardsCertification from "@/components/common/awards-certification";
// import { BlogGrid } from "@/components/common/blogs";


const blogPosts = [
    {
        title: "Top API Trends to Watch in 2026: Security, AI & Governance",
        excerpt:
            "APIs sit quietly in the background of almost every digital thing you use — payments, logins, deliveries, health apps, banking, you name it. If your business builds or uses software, you're already relying on APIs more than you realize. But the way APIs are designed, secured, and managed is changing fast. In 2026, it's not …",
        image:
            "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_Top-API-Trends-to-Watch-in-2026_Se-2.png",
        author: "Shubendu Biswas",
        role: "",
        avatar:
            "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/aniruddh-bhattacharya-150x150-2.jpg",
        link: "#",
    },
    {
        title:
            "How US SMEs Can Reduce Software Development Costs by 30–50% with Indian Teams",
        excerpt:
            "For most US small and mid-sized businesses, software development has quietly become one of the biggest and fastest-rising operational expenses. Developer salaries climb every year, hiring is slow and competitive, and projects that should feel simple end up requiring a dozen specialized skills. The result? Higher costs, longer timelines, and frustrated internal teams. Yet there's …",
        image:
            "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_How-US-SMEs-Can-Reduce-Software-De-3.png",
        author: "Aniruddh Bhattacharya",
        role: "",
        avatar:
            "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/aniruddh-bhattacharya-150x150-2.jpg",
        link: "#",
    },
    {
        title:
            "Django for E-commerce: When to Choose It Over Shopify or Magento",
        excerpt:
            "Choosing the right technology for your online store is a big decision. It affects how fast you can launch, how easily you can grow, and how much control you have over your business. Many brands start with popular platforms like Shopify or Magento. They are well-known and trusted, making it easy to go live quickly. …",
        image:
            "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_Django-for-E-commerce_When-to-Choo-4.png",
        author: "Subhajit Das",
        role: "Delivery Manager",
        avatar:
            "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/subhajit-das-3.png",
        link: "#",
    },
    {
        title: "Why Scalable Architecture Matters for Growing Startups",
        excerpt:
            "As startups grow, early architectural decisions start showing cracks. This article explains how scalable architecture helps companies grow faster without costly rewrites and downtime. …",
        image:
            "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/images/In-House-Banner_Django-for-E-commerce_When-to-Choo-4.png",
        author: "Rahul Sen",
        role: "Tech Lead",
        avatar:
            "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/abb79cee-70e7-400b-94b2-ea8bf3182f73-capitalnumbers-com/assets/icons/subhajit-das-3.png",
        link: "#",
    },
    
];


export default function Blog() {
    // const layouts = [
    //     { count: 1 },
    //     { count: 2 },
    //     { count: 3 },
    // ] as const;

    let offset = 0;

    return (
        <>
            {/* <section className="bg-[#f2f2f2] py-[30px]">
                <div className="container mx-auto px-[15px] space-y-[30px]">
                    {layouts.map(({ count }) => {
                        const slicedPosts = blogPosts.slice(
                            offset,
                            offset + count
                        );
                        offset += count;

                        if (!slicedPosts.length) return null;

                        return (
                            <BlogGrid
                                key={count}
                                posts={slicedPosts}
                                layout={`${count}-card`}
                            />
                            
                        );
                    })}
                </div>
            </section> */}

            <AwardsCertification />
        </>
    );
}
