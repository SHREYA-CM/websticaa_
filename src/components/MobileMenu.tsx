import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

export const MobileMenu = () => {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="w-6 h-6" />
        </Button>
      </SheetTrigger>

      <SheetContent side="left" className="w-80 bg-background border-border">
        <SheetHeader>
          <SheetTitle>
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-purple-pink flex items-center justify-center">
                <span className="text-foreground font-bold text-xl">W</span>
              </div>
              <span className="text-foreground font-bold text-xl">webestica</span>
            </div>
          </SheetTitle>
        </SheetHeader>

        <nav className="flex flex-col gap-4 mt-8">
          {/* Home */}
          <a
            href="#"
            onClick={() => setOpen(false)}
            className="text-foreground hover:text-primary transition-colors py-2 text-lg font-medium"
          >
            Home
          </a>

          {/* Services Dropdown */}
          <Collapsible open={servicesOpen} onOpenChange={setServicesOpen}>
            <CollapsibleTrigger className="flex items-center justify-between w-full text-foreground hover:text-primary transition-colors py-2 text-lg font-medium">
              Services
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-300 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
              />
            </CollapsibleTrigger>
            <CollapsibleContent className="pl-4 space-y-2 mt-2">
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="block py-2 text-muted-foreground hover:text-primary transition-colors"
              >
                Webflow Development
              </a>
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="block py-2 text-muted-foreground hover:text-primary transition-colors"
              >
                UI/UX Design
              </a>
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="block py-2 text-muted-foreground hover:text-primary transition-colors"
              >
                Web Design
              </a>
            </CollapsibleContent>
          </Collapsible>

          {/* Resources Dropdown */}
          <Collapsible open={resourcesOpen} onOpenChange={setResourcesOpen}>
            <CollapsibleTrigger className="flex items-center justify-between w-full text-foreground hover:text-primary transition-colors py-2 text-lg font-medium">
              Resources
              <ChevronDown
                className={`w-5 h-5 transition-transform duration-300 ${
                  resourcesOpen ? "rotate-180" : ""
                }`}
              />
            </CollapsibleTrigger>
            <CollapsibleContent className="pl-4 space-y-2 mt-2">
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="block py-2 text-muted-foreground hover:text-primary transition-colors"
              >
                Blog
              </a>
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="block py-2 text-muted-foreground hover:text-primary transition-colors"
              >
                Case Studies
              </a>
              <a
                href="#"
                onClick={() => setOpen(false)}
                className="block py-2 text-muted-foreground hover:text-primary transition-colors"
              >
                Documentation
              </a>
            </CollapsibleContent>
          </Collapsible>

          {/* Webflow Templates */}
          <a
            href="#"
            onClick={() => setOpen(false)}
            className="text-foreground hover:text-primary transition-colors py-2 text-lg font-medium"
          >
            Webflow Templates
          </a>

          {/* Bootstrap Templates */}
          <a
            href="#"
            onClick={() => setOpen(false)}
            className="text-foreground hover:text-primary transition-colors py-2 text-lg font-medium"
          >
            Bootstrap Templates
          </a>

          {/* CTA Button */}
          <Button
            variant="hero"
            size="lg"
            className="mt-4 w-full"
            onClick={() => setOpen(false)}
          >
            Contact Us
          </Button>
        </nav>
      </SheetContent>
    </Sheet>
  );
};
