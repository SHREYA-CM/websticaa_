"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Quote, Info, Mouse } from "lucide-react";
import { Link } from "react-router-dom";

// ✅ Projects List
const projects = [
  {
    title: "Iconstica · Icon Library",
    link: "https://www.iconstica.com/",
    image:
      "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/664b03c5e4f48db0f42c6496_work-05.avif",
    tags: ["UI/UX Design", "Webflow Development", "Animation"],
    icon: Mouse,
    description:
      "Iconstica is our latest venture, created for designers and developers offering an extensive range of premium and free icons.",
    author: "Salim Lunat",
    role: "Founder - Iconstica",
    avatar:
      "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/664b047ed8bcc371c827fd62_avatar-07.avif",
  },

  {
    title: "E54 · Marketing Efficiency Platform",
    link: "https://www.e54.io/",
    image:
      "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/64f5af87b3bd2af3ca9e6f0b_work-04.avif",
    tags: ["UI/UX Design", "Webflow Development", "Animation"],
    icon: Quote,
    description:
      "Salim and his team were impressive on our project. Their execution was at the level of top agencies.",
    author: "Romain T",
    role: "Co-founder - e54.io",
    avatar:
      "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/64f5a32eb3bd2af3ca901ea8_avatar-06.avif",
  },

  {
    title: "Puremium · High-Intent Users Generation",
    link: "https://www.puremium.com/",
    image:
      "https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/6527b2027be2a14ddfad179a_puremium.avif",
    tags: ["UI/UX Design", "Webflow Development", "Animation"],
    icon: Info,
    description:
      "Puremium helps businesses generate high-intent users with targeted marketing and modern design solutions.",
  },
];

// ✅ Component Start
export const PortfolioSection = () => {
  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-6">
        {/* ✅ Section Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Work highlights
          </h2>
        </div>

        {/* ✅ Project Cards */}
        <div className="space-y-12">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 group"
            >
              <div className="grid md:grid-cols-2 gap-8">
                {/* ✅ Image */}
                <div className="relative overflow-hidden h-[400px] md:h-auto">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                {/* ✅ Content */}
                <div className="p-8 flex flex-col justify-center">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag, i) => (
                      <Badge
                        key={i}
                        variant="outline"
                        className="bg-secondary border-primary/30"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <h3 className="text-3xl font-bold mb-4">{project.title}</h3>

                  <div className="mb-6">
                    <div className="flex items-start gap-3 mb-4">
                      <project.icon className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                      <p className="text-muted-foreground">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  {/* ✅ Author Info (if available) */}
                  {project.author && (
                    <div className="flex items-center gap-3 mb-6">
                      <img
                        src={project.avatar}
                        alt={project.author}
                        className="w-12 h-12 rounded-full"
                      />
                      <div>
                        <p className="font-semibold">{project.author}</p>
                        <p className="text-sm text-muted-foreground">
                          {project.role}
                        </p>
                      </div>
                    </div>
                  )}

                  {/* ✅ Live Button */}
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-fit group-hover:bg-primary group-hover:text-primary-foreground"
                    asChild
                  >
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View live site
                      <ExternalLink className="ml-2 w-4 h-4" />
                    </a>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* ✅ All Projects Button (Corrected) */}
        <div className="text-center mt-12">
          <Link to="/webflow-projects">
            <Button
              size="lg"
              className="px-8 py-6 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl hover:opacity-90 transition"
            >
              View all webflow projects
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};
