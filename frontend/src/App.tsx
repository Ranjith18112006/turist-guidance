import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import DistrictsPage from "./pages/DistrictsPage";
import DistrictDetailPage from "./pages/DistrictDetailPage";
import PlaceDetailPage from "./pages/PlaceDetailPage";
import CategoryDetailPage from "./pages/CategoryDetailPage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import ContributePage from "./pages/ContributePage";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import NotFound from "./pages/NotFound";
import PlanTripDashboard from "./pages/PlanTripDashboard";
import { AppDataProvider } from "@/data/AppDataProvider";

const queryClient = new QueryClient();

const App = () => (
  <AppDataProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/districts" element={<DistrictsPage />} />
            <Route path="/district/:id" element={<DistrictDetailPage />} />
            <Route path="/place/:id" element={<PlaceDetailPage />} />
            <Route path="/category/:id" element={<CategoryDetailPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/contribute" element={<ContributePage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/plan-trip" element={<PlanTripDashboard />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </AppDataProvider>
);

export default App;
