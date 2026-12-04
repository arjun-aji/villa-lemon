import React, { useRef, useState } from "react";
import { CheckCircle2, Loader2, MessageCircle, Sparkles } from "lucide-react";
import { useSiteConfig } from "@/hooks/useSiteConfig";
import { useScrollTextReveal } from "@/hooks/useTextReveal";
import { buildWhatsAppUrl, submitCustomTripEnquiry } from "@/services/bookingService";

const EXPERIENCE_OPTIONS = [
  "Varkala Sightseeing",
  "Day Trips",
  "Backwaters & Kayaking",
  "Temples & Heritage",
  "Airport Pickup & Rides",
  "Villa Stay",
  "Yoga & Ayurveda",
];

export const CustomTripPlanner: React.FC = () => {
  const { contact } = useSiteConfig();
  const sectionRef = useRef<HTMLElement>(null);
  useScrollTextReveal(sectionRef);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [peopleCount, setPeopleCount] = useState(2);
  const [preferredDate, setPreferredDate] = useState("");
  const [numberOfDays, setNumberOfDays] = useState("1 Day");
  const [preferredDestinations, setPreferredDestinations] = useState("");
  const [experiences, setExperiences] = useState<string[]>(["Day Trips"]);
  const [budget, setBudget] = useState("");
  const [additionalRequirements, setAdditionalRequirements] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const toggleExperience = (exp: string) => {
    setExperiences((prev) =>
      prev.includes(exp) ? prev.filter((item) => item !== exp) : [...prev, exp]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await submitCustomTripEnquiry({
        name,
        phone,
        email,
        peopleCount,
        preferredDate,
        numberOfDays,
        preferredDestinations,
        experiences,
        budget,
        additionalRequirements,
      });
      setSuccess(true);
      setName("");
      setPhone("");
      setEmail("");
      setPreferredDestinations("");
      setBudget("");
      setAdditionalRequirements("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit your trip enquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = buildWhatsAppUrl(
    contact.whatsapp,
    `Hello Varkala Holidays! I'd like to plan a custom Kerala trip${
      preferredDestinations ? ` to ${preferredDestinations}` : ""
    } for ${peopleCount} people (${numberOfDays}).`
  );

  return (
    <section ref={sectionRef} id="plan-trip" className="py-14 sm:py-20 bg-[#FBF5EA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-[#E6DDD0] shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 bg-[#153E2C] text-[#FBF5EA] p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div data-gsap-text className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E3974F]">
                <Sparkles className="w-3.5 h-3.5" />
                Tailored Kerala Travel
              </div>
              <h2 data-gsap-text className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
                Plan Your Custom Trip
              </h2>
              <p data-gsap-text className="text-sm text-[#F2E9D9]/85 leading-relaxed">
                Tell us your travel dates, group size, and wishlist — from Varkala cliff walks and
                Munroe Island backwaters to Jatayu Earth Center, airport pickups, and private villa
                stays.
              </p>

              <ul className="space-y-2.5 pt-3 text-xs sm:text-sm text-[#F2E9D9]/90">
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E3974F]" />
                  Direct assistance from our local Varkala concierge
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E3974F]" />
                  Private AC vehicles, local guides &amp; flexible schedules
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E3974F]" />
                  Seamless pairing with Villa Lemon stays &amp; yoga retreats
                </li>
              </ul>
            </div>

            <div className="pt-5 border-t border-white/15 space-y-3">
              <p className="text-xs text-[#F2E9D9]/75">
                Prefer instant chat? Speak with us directly on WhatsApp:
              </p>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#B94F28] hover:bg-[#9B3F1E] text-white text-xs sm:text-sm font-semibold transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Enquire on WhatsApp ({contact.whatsapp})
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 p-7 sm:p-10">
            {success ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10 space-y-4">
                <div className="w-14 h-14 rounded-full bg-[#153E2C]/10 text-[#153E2C] flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-[#153E2C]">
                  Custom Trip Request Sent!
                </h3>
                <p className="text-sm text-[#746F62] max-w-md leading-relaxed">
                  We have received your custom itinerary request. Our Varkala travel team will reach
                  out shortly with a tailored plan and quote.
                </p>
                <button
                  type="button"
                  onClick={() => setSuccess(false)}
                  className="px-6 py-2.5 rounded-full bg-[#153E2C] text-white text-xs font-semibold hover:bg-[#0C2D20] cursor-pointer"
                >
                  Plan Another Trip
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="rounded-xl bg-[#B94F28]/10 border border-[#B94F28]/30 px-4 py-3 text-xs text-[#9B3F1E]">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                    />
                  </div>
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
                      className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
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
                      className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                      Number of People
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={60}
                      value={peopleCount}
                      onChange={(e) => setPeopleCount(Number(e.target.value))}
                      className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                      Number of Days
                    </label>
                    <select
                      value={numberOfDays}
                      onChange={(e) => setNumberOfDays(e.target.value)}
                      className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                    >
                      <option value="Half Day">Half Day (4-5 Hours)</option>
                      <option value="1 Day">1 Day</option>
                      <option value="2-3 Days">2-3 Days</option>
                      <option value="4-7 Days">4-7 Days</option>
                      <option value="1+ Week">1+ Week</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                      Preferred Destinations
                    </label>
                    <input
                      type="text"
                      value={preferredDestinations}
                      onChange={(e) => setPreferredDestinations(e.target.value)}
                      placeholder="e.g. Jatayu, Munroe Island, Alleppey, Ponmudi"
                      className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                      Budget Range (Optional)
                    </label>
                    <input
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="e.g. ₹5,000 - ₹15,000"
                      className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-[#1F261F] mb-2">
                    Experiences Interested In
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {EXPERIENCE_OPTIONS.map((exp) => {
                      const selected = experiences.includes(exp);
                      return (
                        <button
                          key={exp}
                          type="button"
                          onClick={() => toggleExperience(exp)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                            selected
                              ? "bg-[#153E2C] text-white border-[#153E2C]"
                              : "bg-[#FBF5EA] text-[#1F261F] border-[#E6DDD0] hover:border-[#153E2C]/40"
                          }`}
                        >
                          {exp}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1F261F] mb-1">
                    Additional Requirements
                  </label>
                  <textarea
                    rows={3}
                    value={additionalRequirements}
                    onChange={(e) => setAdditionalRequirements(e.target.value)}
                    placeholder="Share pickup location, pace preferences, child seats, or special requests..."
                    className="w-full rounded-xl bg-[#FBF5EA]/60 border border-[#E6DDD0] px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#153E2C]"
                  />
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#B94F28] hover:bg-[#9B3F1E] text-white text-sm font-semibold shadow-sm disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                    Submit Custom Trip Enquiry
                  </button>
                  <span className="text-[11px] text-[#746F62]">
                    No payment required &middot; Fast local response
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
