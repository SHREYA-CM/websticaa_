export const TechStackSection = () => {
  const tools = [
    { name: "Figma", src: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/63f35a24327ae9deacad6f40_figma.svg" },
    { name: "Bootstrap", src: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/64216c0e227524edfe1dcb4f_bootstrap.svg" },
    { name: "Illustrator", src: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/664edc9a75b267953e27a939_colored-mark.svg" },
    { name: "Webflow", src: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/651ff5bb9de38d298eddede9_webflow.svg" },
    { name: "Webestica", src: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/63f355102e8890541fda4058_wbs.svg" },
    { name: "Photoshop", src: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/63f355332ba0d47ba2c5498f_photoshop.svg" },
    { name: "Adobe XD", src: "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/63f35a17461fa065b2e66c1d_adobe-xd.svg" },
  ];

  return (
    <section className="py-12 relative">
      <div className="container mx-auto px-6">
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
          {tools.map((tool, index) => (
            <div
              key={index}
              className="grayscale hover:grayscale-0 opacity-50 hover:opacity-100 transition-all duration-300 floating-animation"
              style={{ animationDelay: `${index * 0.5}s` }}
            >
              <img
                src={tool.src}
                alt={tool.name}
                className="h-12 w-auto"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
