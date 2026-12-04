import React from "react";
import { Clock, ExternalLink, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { CustomTripPlanner } from "@/components/home/CustomTripPlanner";
import { useSiteConfig } from "@/hooks/useSiteConfig";
import { useSeo } from "@/hooks/useSeo";
import { buildWhatsAppUrl } from "@/services/bookingService";

export const ContactPage: React.FC = () => {
  const { contact } = useSiteConfig();

  useSeo({
    title: "Contact Varkala Holidays by Villa Lemon | Bookings & Travel Help",
    description:
      "Contact our Varkala travel desk for day trips, Kerala holiday packages, airport pickups, villa stays and yoga retreats.",
    canonicalPath: "/contact",
  });

  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsapp,
    "Hello Varkala Holidays! I have a travel enquiry."
  );

  return (
    <div className="bg-cream-paper min-h-screen pt-10 sm:pt-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <header className="space-y-2 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#B94F28]">
            Get in Touch
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#153E2C]">
            Contact &amp; Travel Assistance
          </h1>
          <p className="text-sm sm:text-base text-[#746F62]">
            Reach our local Villa Lemon desk in Varkala for bookings, custom itineraries, or
            airport transfers.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="rounded-2xl bg-white border border-[#E6DDD0] p-5 space-y-2">
            <Phone className="w-5 h-5 text-[#B94F28]" />
            <h2 className="font-serif text-xl font-bold text-[#153E2C]">Phone</h2>
            <a
              href={`tel:${contact.phone.replace(/\s+/g, "")}`}
              className="text-sm text-[#1F261F] hover:text-[#B94F28] block"
            >
              {contact.phone}
            </a>
          </div>

          <div className="rounded-2xl bg-white border border-[#E6DDD0] p-5 space-y-2">
            <MessageCircle className="w-5 h-5 text-[#B94F28]" />
            <h2 className="font-serif text-xl font-bold text-[#153E2C]">WhatsApp</h2>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-[#1F261F] hover:text-[#B94F28] inline-flex items-center gap-1"
            >
              <span>{contact.whatsapp}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="rounded-2xl bg-white border border-[#E6DDD0] p-5 space-y-2">
            <Mail className="w-5 h-5 text-[#B94F28]" />
            <h2 className="font-serif text-xl font-bold text-[#153E2C]">Email</h2>
            <a
              href={`mailto:${contact.email}`}
              className="text-sm text-[#1F261F] hover:text-[#B94F28] break-all block"
            >
              {contact.email}
            </a>
          </div>

          <div className="rounded-2xl bg-white border border-[#E6DDD0] p-5 space-y-2">
            <Clock className="w-5 h-5 text-[#B94F28]" />
            <h2 className="font-serif text-xl font-bold text-[#153E2C]">Reception Hours</h2>
            <p className="text-sm text-[#746F62]">{contact.receptionHours}</p>
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-[#E6DDD0] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#B94F28] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-serif text-xl font-bold text-[#153E2C]">Location</h2>
              <p className="text-sm text-[#746F62]">{contact.address}</p>
            </div>
          </div>
          {contact.googleMapsLink && (
            <a
              href={contact.googleMapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#153E2C] text-white text-xs font-semibold shrink-0"
            >
              Open in Google Maps
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      </div>

      <CustomTripPlanner />
    </div>
  );
};
