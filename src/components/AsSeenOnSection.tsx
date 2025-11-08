export const AsSeenOnSection = () => {
  const logos = [
    { 
      name: "Framer",
      src: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb312cf0ab1ec93aa71a6_framer-logo.svg"
    },
    { 
      name: "Webflow",
      src: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb72741ed85af7d64f5e0_webflow-logo.svg"
    },
    { 
      name: "Contra",
      src: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb3121dd15b87dadd2ac5_contra-logo.svg"
    },
    { 
      name: "Bootstrap",
      src: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb3120486a663fb451558_bootstrap-logo.svg"
    },
    { 
      name: "Awwwards",
      src: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb3124980a82d64b864f6_awwards-logo.svg"
    },
    { 
      name: "Lemon Squeezy",
      src: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb3124980a82d64b864f9_lemonsqueezy-logo.svg"
    },
    { 
      name: "Muzli",
      src: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb63d9886a919c0efb29e_muzli-logo.svg"
    },
    { 
      name: "Land-book",
      src: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/671cb47cb80cfa84cbab921c_land-book-logo.svg"
    },
  ];

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">As seen on:</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-items-center">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="grayscale hover:grayscale-0 opacity-60 hover:opacity-100 transition-all duration-300"
            >
              <img
                src={logo.src}
                alt={logo.name}
                className="h-8 md:h-10 w-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
