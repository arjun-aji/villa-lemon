import React, { useState, useEffect } from "react";
import { X, CheckCircle2, Loader2, MessageCircle } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { useSiteConfig } from "@/hooks/useSiteConfig";
import { buildWhatsAppUrl, submitEnquiry } from "@/services/bookingService";

export const BookingEnquiryModal: React.FC = () => {
  const { isOpen, prefill, closeBooking } = useBooking();
  const { contact } = useSiteConfig();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [planningDate, setPlanningDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSuccess(false);
      setError(null);
      setMessage(
        prefill?.defaultNotes ||
          (prefill?.subject ? `I would like to enquire about: ${prefill.subject}` : "")
      );
    }
  }, [isOpen, prefill]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) closeBooking();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, closeBooking]);

  if (!isOpen) return null;

  const interestTag =
    prefill?.category === "ride"
      ? "Airport Transfer"
      : prefill?.category === "stay"
      ? "Villa Accommodation"
      : prefill?.category === "retreat"
      ? "Yoga Retreat"
      : prefill?.category === "custom"
      ? "Customized Package"
      : "Sightseeing Tours";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await submitEnquiry({
        name,
        email,
        phone,
        whatsappNumber: phone,
        planningDate: planningDate || undefined,
        adults: Number(adults) || 1,
        interestedIn: [interestTag],
        howFound: "varkalaholidays.in",
        message: prefill?.subject ? `[${prefill.subject}]\n${message}` : message,
      });
      setSuccess(true);
      setName("");
      setEmail("");
      setPhone("");
      setPlanningDate("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not send enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsapp,
    `Hello Varkala Holidays! I'm interested in: ${prefill?.subject || "a trip in Varkala"}`
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-[#0C2D20]/60 backdrop-blur-xs"
        onClick={closeBooking}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-modal-title"
        className="relative z-10 w-full max-w-lg rounded-3xl bg-[#FBF5EA] border border-[#E6DDD0] shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
      >
        <button
          type="button"
          onClick={closeBooking}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white border border-[#E6DDD0] flex items-center justify-center text-[#1F261F] hover:bg-[#F2E9D9] cursor-pointer"
          aria-label="Close booking dialog"
        >
          <X className="w-4 h-4" />
        </button>

        {success ? (
          <div className="py-8 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-[#153E2C]/10 text-[#153E2C] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h3 id="booking-modal-title" className="font-serif text-3xl font-bold text-[#153E2C]">
              Enquiry Received
            </h3>
            <p className="text-sm text-[#746F62] max-w-sm mx-auto leading-relaxed">
              Thank you! Our Villa Lemon travel team in Varkala has received your request and will
              respond shortly.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#153E2C] text-white text-sm font-semibold hover:bg-[#0C2D20]"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
              <button
                type="button"
                onClick={closeBooking}
                className="px-5 py-2.5 rounded-full border border-[#E6DDD0] bg-white text-sm font-medium text-[#1F261F] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B94F28]">
              Varkala Holidays Concierge
            </p>
            <h3 id="booking-modal-title" className="font-serif text-3xl font-bold text-[#153E2C] mt-1 pr-8">
              {prefill?.subject || "Book Your Experience"}
            </h3>
            <p className="text-sm text-[#746F62] mt-1.5">
              Send your details below and our local team will confirm availability and arrangements.
            </p>

            {error && (
              <div className="mt-4 rounded-xl bg-[#B94F28]/10 border border-[#B94F28]/30 px-4 py-3 text-xs text-[#9B3F1E]">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-xl bg-white border border-[#E6DDD0] px-3.5 py-2.5 text-sm text-[#1F261F] focus:outline-none focus:border-[#153E2C]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl bg-white border border-[#E6DDD0] px-3.5 py-2.5 text-sm text-[#1F261F] focus:outline-none focus:border-[#153E2C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl bg-white border border-[#E6DDD0] px-3.5 py-2.5 text-sm text-[#1F261F] focus:outline-none focus:border-[#153E2C]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    value={planningDate}
                    onChange={(e) => setPlanningDate(e.target.value)}
                    className="w-full rounded-xl bg-white border border-[#E6DDD0] px-3.5 py-2.5 text-sm text-[#1F261F] focus:outline-none focus:border-[#153E2C]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                    Travellers
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={50}
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full rounded-xl bg-white border border-[#E6DDD0] px-3.5 py-2.5 text-sm text-[#1F261F] focus:outline-none focus:border-[#153E2C]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                  Trip Notes / Requirements *
                </label>
                <textarea
                  rows={3}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full rounded-xl bg-white border border-[#E6DDD0] px-3.5 py-2.5 text-sm text-[#1F261F] focus:outline-none focus:border-[#153E2C]"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#B94F28] text-white text-sm font-semibold hover:bg-[#9B3F1E] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                  Send Enquiry
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#153E2C] text-white text-sm font-semibold hover:bg-[#0C2D20] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp
                </a>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
