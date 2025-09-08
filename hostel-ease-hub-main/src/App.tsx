import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import AdminDashboard from "./pages/AdminDashboard";
import AdminVerification from "./pages/AdminVerification";
import AdminComplaints from "./pages/AdminComplaints";
import AdminFraud from "./pages/AdminFraud";
import AdminNotifications from "./pages/AdminNotifications";
import AdminOffers from "./pages/AdminOffers"; // Added import for offers page
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/admin-dashboard" element={<AdminDashboard />} />
          <Route path="/admin-verification" element={<AdminVerification />} />
          <Route path="/admin-complaints" element={<AdminComplaints />} />
          <Route path="/admin-fraud" element={<AdminFraud />} />
          <Route path="/admin-notifications" element={<AdminNotifications />} />
          <Route path="/admin-offers" element={<AdminOffers />} /> {/* Added offers route */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
