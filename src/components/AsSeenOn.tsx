"use client";

export const AsSeenOn = () => {
  return (
    <section className="py-20 bg-[#05070d]">
      <div className="container mx-auto px-6">

        {/* Heading */}
        <h3 className="text-center text-3xl font-bold text-gray-300 mb-16">
          As seen on:
        </h3>

        {/* ✅ EXACT GRID OF 8 LOGOS */}
        <div className="
          grid 
          grid-cols-8 
          items-center 
          gap-10 
          max-w-7xl 
          mx-auto
        ">
          <img src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb312cf0ab1ec93aa71a6_framer-logo.svg" className="h-7 mx-auto opacity-90" />

          <img src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb72741ed85af7d64f5e0_webflow-logo.svg" className="h-7 mx-auto opacity-90" />

          <img src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb3121dd15b87dadd2ac5_contra-logo.svg" className="h-7 mx-auto opacity-90" />

          <img src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb3120486a663fb451558_bootstrap-logo.svg" className="h-7 mx-auto opacity-90" />

          <img src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb3124980a82d64b864f6_awwards-logo.svg" className="h-7 mx-auto opacity-90" />

          <img src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb3124980a82d64b864f9_lemonsqueezy-logo.svg" className="h-7 mx-auto opacity-90" />

          {/* ✅ Missing Muzli logo */}
          <img src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb63d9886a919c0efb29e_muzli-logo.svg" className="h-7 mx-auto opacity-90" />

          <img src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb47cb80cfa84cbab921c_land-book-logo.svg" className="h-7 mx-auto opacity-90" />
        </div>

      </div>
    </section>
  );
};

export default AsSeenOn;
