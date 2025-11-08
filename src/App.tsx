import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import Contact from "./pages/Contact";
import WebflowProjects from "./pages/WebflowProjects";  // ✅ Added
import NotFound from "./pages/NotFound";

// -----------------------------------------------------
// ✅ Create Query Client
// -----------------------------------------------------
const queryClient = new QueryClient();

// -----------------------------------------------------
// ✅ Main App Component
// -----------------------------------------------------
const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        {/* ✅ Toast Notifications */}
        <Toaster />
        <Sonner />

        {/* ✅ Routing System */}
        <BrowserRouter
          future={{
            v7_startTransition: true,
            v7_relativeSplatPath: true,
          }}
        >
          <Routes>
            {/* ✅ Home Page */}
            <Route path="/" element={<Index />} />

            {/* ✅ Contact Page */}
            <Route path="/contact" element={<Contact />} />

            {/* ✅ Webflow Projects Page */}
            <Route path="/webflow-projects" element={<WebflowProjects />} />

            {/* ✅ 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
