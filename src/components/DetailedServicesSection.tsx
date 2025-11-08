import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code2, Palette } from "lucide-react";

export const DetailedServicesSection = () => {
  return (
    <section className="py-20 relative">
      <div className="absolute inset-0 gradient-purple-pink opacity-5 blur-3xl"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our services</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Website Development */}
          <Card className="relative overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 group">
            <div className="p-8">
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Code2 className="w-8 h-8 text-primary" />
              </div>

              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <img 
                    src="https://cdn.prod.website-files.com/6333c43995273d509e9a2a16/65cd9e3e48e4112d27911b8c_webflow-icon-white.svg" 
                    alt="Webflow" 
                    className="w-6 h-6"
                  />
                  <span className="text-sm font-medium text-muted-foreground">Webflow</span>
                </div>
                <h3 className="text-3xl font-bold mb-4">Website Development</h3>
              </div>

              <p className="text-muted-foreground mb-6">
                Convert designs to websites, migrate from outdated CMS to Webflow, or kickstart with Website design to Webflow website.
              </p>

              <Button variant="outline" size="lg" className="group-hover:bg-primary group-hover:text-primary-foreground">
                Start a project
              </Button>

              {/* Decorative elements */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/5 rounded-full blur-2xl"></div>
            </div>
          </Card>

          {/* Website Design */}
          <Card className="relative overflow-hidden bg-card border-border hover:border-primary/50 transition-all duration-300 group">
            <div className="p-8">
              <div className="w-16 h-16 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <Palette className="w-8 h-8 text-primary" />
              </div>

              <h3 className="text-3xl font-bold mb-4">Website Design</h3>

              <p className="text-muted-foreground mb-6">
                Design stunning websites with engaging narratives, top-notch visuals, exceptional UX/UI, and a focus on optimal usability.
              </p>

              <Button variant="outline" size="lg" className="group-hover:bg-primary group-hover:text-primary-foreground">
                Get a quote
              </Button>

              {/* Decorative elements */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/5 rounded-full blur-2xl"></div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
