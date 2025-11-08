import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";
import heroRays from "@/assets/hero-rays.jpg";

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background rays */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `url(${heroRays})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      
      {/* Floating badges - scattered on right side */}
      <div className="absolute top-[15%] right-[8%] animate-float" style={{ animationDelay: "0s" }}>
        <div className="glass px-4 py-2 rounded-full text-sm flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-secondary" />
          Premium Design
        </div>
      </div>
      
      <div className="absolute top-[25%] right-[20%] animate-float-slow" style={{ animationDelay: "0.5s" }}>
        <div className="glass px-4 py-2 rounded-full text-sm flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-accent" />
          Fast Loading
        </div>
      </div>
      
      <div className="absolute top-[35%] right-[12%] animate-float" style={{ animationDelay: "1s" }}>
        <div className="glass px-4 py-2 rounded-full text-sm flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary" />
          SEO Optimized
        </div>
      </div>
      
      <div className="absolute top-[45%] right-[25%] animate-float-slow" style={{ animationDelay: "1.5s" }}>
        <div className="glass px-4 py-2 rounded-full text-sm flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-secondary" />
          Mobile Ready
        </div>
      </div>
      
      <div className="absolute top-[55%] right-[15%] animate-float" style={{ animationDelay: "2s" }}>
        <div className="glass px-4 py-2 rounded-full text-sm flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-accent" />
          Secure Code
        </div>
      </div>
      
      <div className="absolute top-[65%] right-[8%] animate-float-slow" style={{ animationDelay: "2.5s" }}>
        <div className="glass px-4 py-2 rounded-full text-sm flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-primary" />
          Clean Design
        </div>
      </div>

      {/* Content - Left aligned */}
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm">Professional Web Solutions</span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            We Create{" "}
            <span className="gradient-text">Exceptional</span>
            <br />
            Digital Experiences
          </h1>

          {/* Description */}
          <p className="text-xl text-muted-foreground mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Transform your vision into reality with cutting-edge web development and stunning UI/UX design that makes your brand unforgettable.
          </p>

          {/* CTA Button */}
          <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-all text-lg group"
            >
              Start Your Project
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
