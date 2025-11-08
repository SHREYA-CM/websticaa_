"use client";

import { useState } from "react";
import { Link } from "react-router-dom";            // ✅ add
import { Button } from "@/components/ui/button";
import { MobileMenu } from "@/components/MobileMenu";

// ✅ Icons import
import {
  BootstrapIcon,
  LayoutTemplate,
  Figma,
  Palette,
  FramerIcon,
  FileText,
  Library,
  ChevronDown,
} from "@/components/Icons";

export const Navigation = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const megaMenu = [
    {
      name: "Services",
      width: "w-[32rem]",
      items: [
        { title: "Webflow Development", desc: "High-end Webflow websites for brands", icon: LayoutTemplate, href: "#" },
        { title: "UI/UX Design", desc: "Modern, premium UI/UX for websites", icon: Palette, href: "#" },
        { title: "Template Customization", desc: "Custom Webflow/Figma/Framer templates", icon: Figma, href: "#" },
      ],
    },
    {
      name: "Explore",
      width: "w-[22rem]",
      items: [
        { title: "Webflow Templates", desc: "Pixel-perfect templates", icon: LayoutTemplate, href: "#" },
        { title: "Framer Templates", desc: "Modern Framer websites", icon: FramerIcon, href: "#" },
        { title: "Bootstrap Templates", desc: "Developer friendly templates", icon: BootstrapIcon, href: "#" },
      ],
    },
    {
      name: "Resources",
      width: "w-[32rem]",
      items: [
        { title: "Premium Bootstrap templates", desc: "Developer-friendly & component-based templates", icon: BootstrapIcon, href: "#" },
        { title: "Free Webflow templates", desc: "Freebies to clone on your dashboard", icon: LayoutTemplate, href: "#" },
        { title: "Free Figma templates", desc: "Get your hands on Figma freebies", icon: Figma, href: "#" },
        { title: "Premium Figma templates", desc: "Top-tier Figma templates for creatives", icon: Palette, href: "#" },
        { title: "Framer templates", desc: "Premium quality templates for professionals", icon: FramerIcon, href: "#" },
        { title: "Blog and resources", desc: "Discover articles & tutorials", icon: FileText, href: "#" },
        { title: "Iconistica Icon Library", desc: "4000+ icons, 23 categories + free icons", icon: Library, href: "https://iconistica.com", external: true },
      ],
    },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-b border-gray-800">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* ✅ Logo */}
          <Link to="/" className="flex items-center gap-2 cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 flex items-center justify-center">
              <span className="text-white font-bold text-xl">W</span>
            </div>
            <span className="text-white font-bold text-xl">webestica</span>
          </Link>

          {/* ✅ Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-300 hover:text-white cursor-pointer">
              Home
            </Link>

            {megaMenu.map((menu) => (
              <div
                key={menu.name}
                className="relative"
                onMouseEnter={() => setActiveMenu(menu.name)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <button className="flex items-center text-gray-300 hover:text-white">
                  {menu.name}
                  <ChevronDown
                    className={`ml-1 h-4 w-4 transition-all ${activeMenu === menu.name ? "rotate-180" : ""}`}
                  />
                </button>

                {activeMenu === menu.name && (
                  <div className={`absolute left-0 mt-4 p-4 rounded-2xl bg-gray-900/90 backdrop-blur-xl border border-gray-700 shadow-2xl ${menu.width}`}>
                    <div className="grid gap-2">
                      {menu.items.map((item) => (
                        <a
                          key={item.title}
                          href={item.href}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-800 transition"
                        >
                          <item.icon className="w-6 h-6 text-purple-400" />
                          <div>
                            <p className="text-white font-semibold">
                              {item.title}
                              {item.external && <span className="ml-2 text-gray-400">↗</span>}
                            </p>
                            <p className="text-gray-400 text-sm">{item.desc}</p>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}

            <Link to="/about" className="text-gray-300 hover:text-white cursor-pointer">
              About
            </Link>
            <Link to="/contact" className="text-gray-300 hover:text-white cursor-pointer">
              Contact
            </Link>
          </div>

          {/* ✅ CTA → Contact Us */}
          <Link to="/contact" className="hidden md:inline-flex">
            <Button className="bg-white text-black hover:bg-gray-200">
              Contact Us
            </Button>
          </Link>

          {/* ✅ Mobile */}
          <MobileMenu />
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
