import { Suspense, lazy, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import MainNavbar from "@/wComponents/mainNavbar";
import Loader from "@/wComponents/loader";

const Index = lazy(() => import("./pages/Index"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const AddProject = lazy(() => import("./pages/AddProject"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const pageTransition = {
  initial: { opacity: 0, x: 100 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -100 },
  transition: { duration: 0.5 },
};

const Page = ({ children }: { children: React.ReactNode }) => (
  <motion.div {...pageTransition}>{children}</motion.div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ChromeNavbar />
        <AnimatePresence mode="wait">
          <AnimatedRoutes />
        </AnimatePresence>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

/** The floating dock navbar — hidden on the editorial home page, which has its own header. */
const ChromeNavbar = () => {
  const { pathname } = useLocation();
  if (pathname === "/") return null;
  return <MainNavbar />;
};

const AnimatedRoutes = () => {
  const location = useLocation();

  // Reset scroll position when navigating to a new route.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center">
          <Loader />
        </div>
      }
    >
      <Routes location={location} key={location.pathname}>
        {/* Home is full-bleed editorial with its own intro — no page slide. */}
        <Route path="/" element={<Index />} />
        <Route path="/projects" element={<Page><Projects /></Page>} />
        <Route path="/projects/:id" element={<Page><ProjectDetail /></Page>} />
        <Route path="/about" element={<Page><About /></Page>} />
        <Route path="/contact" element={<Page><Contact /></Page>} />
        <Route path="/addProject" element={<Page><AddProject /></Page>} />
        <Route path="*" element={<Page><NotFound /></Page>} />
      </Routes>
    </Suspense>
  );
};

export default App;
