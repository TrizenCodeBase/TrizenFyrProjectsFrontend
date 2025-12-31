import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";
import { WishlistProvider } from "@/contexts/WishlistContext";
import { LeadCapturePopup } from "@/components/LeadCapturePopup";
import { useLeadCapture } from "@/hooks/useLeadCapture";
import SignupGate from "@/components/auth/SignupGate";
import SocialMediaSidebar from "@/components/SocialMediaSidebar";
import FloatingActionButtons from "@/components/FloatingActionButtons";
import Index from "./pages/Index";
import SelectDomain from "./pages/SelectDomain";
import DomainProjects from "./pages/DomainProjects";
import ProjectDetail from "./pages/ProjectDetail";
import { useParams } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Cart from "./pages/Cart";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import ThankYou from "./pages/ThankYou";
import DownloadPDF from "./pages/DownloadPDF";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Project Detail Wrapper Component
const ProjectDetailWrapper = () => {
  const { id } = useParams<{ id: string }>();
  return (
    <SignupGate targetPath={`/projects/${id}`}>
      <ProjectDetail />
    </SignupGate>
  );
};

// App Content Component with Lead Capture
const AppContent = () => {
  const { showPopup, handleClose, handleSubmit } = useLeadCapture();

  return (
    <>
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true
        }}
      >
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/thank-you" element={<ThankYou />} />
          <Route path="/download/:leadId" element={<DownloadPDF />} />
          <Route path="/projects" element={<SelectDomain />} />
          <Route 
            path="/projects/domain/:domain" 
            element={<DomainProjects />} 
          />
          <Route 
            path="/projects/:id" 
            element={<ProjectDetailWrapper />} 
          />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
      
      {/* Lead Capture Popup */}
      <LeadCapturePopup
        isOpen={showPopup}
        onClose={handleClose}
        onSubmit={handleSubmit}
      />
      
      {/* Social Media Sidebar */}
      <SocialMediaSidebar />
      
      {/* Floating Action Buttons */}
      <FloatingActionButtons />
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <AppContent />
          </TooltipProvider>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
