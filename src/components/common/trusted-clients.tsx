export default function TrustedClients() {
  const clients = [
    {
      name: "Cinépolis",
      logo: null, // Asset missing, will use placeholder
    },
    {
      name: "Reuters",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/thomson-returns-6.svg",
    },
    {
      name: "Outlook",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/outlook-7.svg",
    },
    {
      name: "Consumer Reports",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/consumer-reports-8.svg",
    },
    {
      name: "NANA",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/nana-9.svg",
    },
    {
      name: "Chalhoub Group",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/chalhoub-group-10.svg",
    },
    {
      name: "Savills",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/savills-11.svg",
    },
    {
      name: "BD",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/bd-12.svg",
    },
    {
      name: "Access Group",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/access-group-13.svg",
    },
    {
      name: "Veolia",
      logo: "https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/test-clones/fdc5a258-3ef4-4c9f-a03d-7e12db0806ed-capitalnumbers-com/assets/svgs/veolia-14.svg",
    },
  ];

  return (
    <section className="bg-[#F5F5F5] py-10 md:py-16 lg:py-20 font-body">
      <div className="container mx-auto px-4 md:px-8 ">
        <h2 className="text-2xl md:text-3xl lg:text-[2.25rem] font-bold text-[#1F2937] text-center mb-10 md:mb-14 leading-tight">
          Enterprises, SMEs & Tech Companies Worldwide Trust Us
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
          {clients.map((client, index) => (
            <div
              key={index}
              className="bg-white rounded-lg shadow-sm border border-transparent hover:shadow-md hover:border-[#F5F5F5] transition-all duration-300 flex items-center justify-center p-6 md:p-8 h-28 md:h-32 w-full"
            >
              {client.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  className="max-w-full max-h-full object-contain w-auto h-12 md:h-14 opacity-90 hover:opacity-100 transition-opacity"
                  loading="lazy"
                />
              ) : (
                <span className="text-xl font-bold text-gray-400 select-none">
                  {client.name}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}