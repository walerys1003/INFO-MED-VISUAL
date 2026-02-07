import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// Pages will be imported as we create them
// import Specialization from "./pages/Specialization";
// import AIInsights from "./pages/AIInsights";
// import ClinicalCases from "./pages/ClinicalCases";
// import Experts from "./pages/Experts";
// import Dashboard from "./pages/Dashboard";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/specialization/:id" element={<div>Specialization Page - Coming Soon</div>} />
          <Route path="/ai-insights" element={<div>AI Insights Page - Coming Soon</div>} />
          <Route path="/clinical-cases" element={<div>Clinical Cases Page - Coming Soon</div>} />
          <Route path="/experts" element={<div>Experts Page - Coming Soon</div>} />
          <Route path="/dashboard" element={<div>Dashboard Page - Coming Soon</div>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;