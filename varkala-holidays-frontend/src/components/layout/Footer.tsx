import React from "react";
import { Link } from "react-router-dom";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "@/components/common/BrandLogo";
import { useSiteConfig } from "@/hooks/useSiteConfig";
import { buildWhatsAppUrl } from "@/services/bookingService";
import { useBooking } from "@/context/BookingContext";

export const Footer: React.FC = () => {
  const { contact } = useSiteConfig();
  const { openBooking } = useBooking();

  const whatsappHref = buildWhatsAppUrl(
    contact.whatsapp,
    "Hello Varkala Holidays! I would like to plan a trip in Varkala, Kerala."
  );

  return (
    <footer className="bg-[#0C2D20] text-[#FBF5EA] relative overflow-hidden">
      {/* Subtle botanical silhouette decoration on right */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 w-72 h-72 opacity-10 bg-radial from-[#FBF5EA]/20 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo variant="light" />
            <p className="text-sm text-[#F2E9D9]/80 leading-relaxed max-w-xs pt-1">
              Curated day trips, sightseeing, local experiences and stays in Varkala, Kerala.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FBF5EA]/10 hover:bg-[#B94F28] text-xs font-semibold text-[#FBF5EA] border border-[#FBF5EA]/15 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                WhatsApp Concierge
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg font-semibold text-white mb-4">Explore</h4>
            <ul className="space-y-2.5 text-sm text-[#F2E9D9]/80">
              <li>
                <Link to="/packages" className="hover:text-[#E3974F] transition-colors">
                  Packages
                </Link>
              </li>
              <li>
                <Link to="/day-trips" className="hover:text-[#E3974F] transition-colors">
                  Day Trips
                </Link>
              </li>
              <li>
                <Link to="/sightseeing" className="hover:text-[#E3974F] transition-colors">
                  Sightseeing
                </Link>
              </li>
              <li>
                <Link to="/experiences" className="hover:text-[#E3974F] transition-colors">
                  Experiences
                </Link>
              </li>
              <li>
                <Link to="/book-a-ride" className="hover:text-[#E3974F] transition-colors">
                  Book a Ride
                </Link>
              </li>
            </ul>
          </div>

          {/* Stay & Wellness */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg font-semibold text-white mb-4">Stay &amp; Wellness</h4>
            <ul className="space-y-2.5 text-sm text-[#F2E9D9]/80">
              <li>
                <Link to="/stays" className="hover:text-[#E3974F] transition-colors">
                  Stays
                </Link>
              </li>
              <li>
                <Link to="/yoga-retreats" className="hover:text-[#E3974F] transition-colors">
                  Yoga Retreats
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2.5 text-sm text-[#F2E9D9]/80">
              <li>
                <Link to="/about" className="hover:text-[#E3974F] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#E3974F] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#E3974F] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/faqs" className="hover:text-[#E3974F] transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Plan Your Trip */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-lg font-semibold text-white mb-4">Plan Your Trip</h4>
            <div className="space-y-2.5 text-xs text-[#F2E9D9]/80 leading-relaxed">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#E3974F] shrink-0 mt-0.5" />
                <span>{contact.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#E3974F] shrink-0" />
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors"
                >
                  {contact.phone}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#E3974F] shrink-0" />
                <a
                  href={`mailto:${contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {contact.email}
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() =>
                openBooking({
                  subject: "Trip Enquiry from Footer",
                  category: "custom",
                })
              }
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E3974F] hover:text-white transition-colors cursor-pointer"
            >
              Send Booking Enquiry &rarr;
            </button>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#FBF5EA]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F2E9D9]/65">
          <p>
            &copy; {new Date().getFullYear()} Varkala Holidays by Villa Lemon. All rights reserved.
          </p>
          <p>varkalaholidays.in &middot; Varkala, Kerala, India</p>
        </div>
      </div>
    </footer>
  );
};
