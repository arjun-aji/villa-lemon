import React, { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation, Link } from "react-router-dom";
import { LanguageProvider } from "@/context/LanguageContext";
import { BookingProvider } from "@/context/BookingContext";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { BookingEnquiryModal } from "@/components/booking/BookingEnquiryModal";
import { HomePage } from "@/pages/HomePage";
import { PackagesPage } from "@/pages/PackagesPage";
import { PackageDetailPage } from "@/pages/PackageDetailPage";
import { DayTripsPage } from "@/pages/DayTripsPage";
import { SightseeingPage } from "@/pages/SightseeingPage";
import { ExperiencesPage } from "@/pages/ExperiencesPage";
import { BookRidePage } from "@/pages/BookRidePage";
import { StaysPage } from "@/pages/StaysPage";
import { StayDetailPage } from "@/pages/StayDetailPage";
import { YogaRetreatsPage } from "@/pages/YogaRetreatsPage";
import { RetreatDetailPage } from "@/pages/RetreatDetailPage";
import { AboutPage } from "@/pages/AboutPage";
import { GalleryPage } from "@/pages/GalleryPage";
import { ContactPage } from "@/pages/ContactPage";
import { FaqsPage } from "@/pages/FaqsPage";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const NotFoundPage: React.FC = () => (
  <div className="bg-cream-paper min-h-[60vh] flex items-center justify-center px-4">
    <div className="text-center space-y-4 max-w-md">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#B94F28]">404</p>
      <h1 className="font-serif text-4xl font-bold text-[#153E2C]">Page Not Found</h1>
      <p className="text-sm text-[#746F62]">
        The page you are looking for does not exist. Explore our Varkala packages and day trips
        instead.
      </p>
      <Link
        to="/"
        className="inline-block px-6 py-3 rounded-full bg-[#153E2C] text-white text-xs font-semibold"
      >
        Back to Home
      </Link>
    </div>
  </div>
);

export function App() {
  return (
    <LanguageProvider>
      <BookingProvider>
        <BrowserRouter>
          <ScrollToTop />
          <div className="min-h-screen flex flex-col bg-[#FBF5EA] text-[#1F261F]">
            <Header />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/packages" element={<PackagesPage />} />
                <Route path="/packages/:slug" element={<PackageDetailPage />} />
                <Route path="/day-trips" element={<DayTripsPage />} />
                <Route path="/sightseeing" element={<SightseeingPage />} />
                <Route path="/experiences" element={<ExperiencesPage />} />
                <Route path="/book-a-ride" element={<BookRidePage />} />
                <Route path="/stays" element={<StaysPage />} />
                <Route path="/stays/:slug" element={<StayDetailPage />} />
                <Route path="/yoga-retreats" element={<YogaRetreatsPage />} />
                <Route path="/yoga-retreats/:slug" element={<RetreatDetailPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/gallery" element={<GalleryPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/faqs" element={<FaqsPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </main>
            <Footer />
            <BookingEnquiryModal />
          </div>
        </BrowserRouter>
      </BookingProvider>
    </LanguageProvider>
  );
}

export default App;
