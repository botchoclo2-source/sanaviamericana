import { HelmetProvider } from 'react-helmet-async';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Equipamiento from "./pages/Equipamiento";
import EquipamientoCategory from "./pages/EquipamientoCategory";
import Cereales from "./pages/Cereales";
import CerealesCategory from "./pages/CerealesCategory";
import Empresa from "./pages/Empresa";
import Contacto from "./pages/Contacto";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/equipamiento" element={<Equipamiento />} />
            <Route path="/equipamiento/:category" element={<EquipamientoCategory />} />
            <Route path="/cereales" element={<Cereales />} />
            <Route path="/cereales/:category" element={<CerealesCategory />} />
            <Route path="/empresa" element={<Empresa />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;