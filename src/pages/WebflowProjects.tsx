"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { ExternalLink } from "lucide-react";

// ✅ Import images from assets folder
import web1 from "@/assets/web1.avif";
import web2 from "@/assets/web2.avif";
import web3 from "@/assets/web3.avif";
import web4 from "@/assets/web4.avif";
import web5 from "@/assets/web5.avif";

const projects = [
  {
    title: "Iconstica Icon Library",
    link: "https://www.iconstica.com/",
    image: web1,
    tags: ["UI/UX", "Webflow Development", "Animation"],
  },
  {
    title: "E54 Marketing Efficiency Platform",
    link: "https://www.e54.io/",
    image: web2,
    tags: ["UI/UX", "Webflow Development", "Animation"],
  },
  {
    title: "Puremium High-Intent Users Generation",
    link: "https://www.puremium.com/",
    image: web3,
    tags: ["UI/UX", "Webflow Development", "Animation"],
  },
  {
    title: "Tip&Tap Digital Menu Solutions",
    link: "https://tipntap.eu/",
    image: web4,
    tags: ["UI/UX", "Webflow Development", "Animation"],
  },
  {
    title: "Jumpee The Ultimate Agency",
    link: "https://www.jumpee.agency/",
    image: web5,
    tags: ["UI/UX", "Webflow Development", "Animation"],
  },
];

export default function WebflowProjects() {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6">

        {/* ✅ Title */}
        <h1 className="text-5xl md:text-6xl font-bold text-center mb-16">
          Our Webflow <span className="gradient-text">projects</span>
        </h1>

        {/* ✅ Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="bg-[#0a0f1f] rounded-3xl p-6 border border-white/10 
              hover:border-primary/40 transition-all hover:scale-[1.02] 
              shadow-lg hover:shadow-primary/20"
            >
              {/* ✅ Project Image */}
              <div className="w-full h-56 rounded-xl overflow-hidden mb-6">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover 
                  hover:scale-110 transition-transform duration-500"
                />
              </div>

              {/* ✅ Title */}
              <h3 className="text-2xl font-semibold mb-4">{project.title}</h3>

              {/* ✅ Tags */}
              <div className="flex flex-wrap gap-3 mb-6">
                {project.tags.map((tag, i) => (
                  <Badge
                    key={i}
                    className="bg-white/10 text-white border-none px-3 py-1"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              {/* ✅ Live Site Button */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary hover:underline text-lg"
              >
                View live site <ExternalLink className="w-4 h-4" />
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
