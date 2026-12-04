import { apiPost } from "@/services/api";
import { DEFAULT_CONTACT } from "@/config/env";
import type { ApiItemResponse, EnquiryPayload } from "@/types/api";

export interface CustomTripInput {
  name: string;
  phone: string;
  email: string;
  peopleCount: number;
  preferredDate: string;
  numberOfDays: string;
  preferredDestinations: string;
  experiences: string[];
  budget: string;
  additionalRequirements: string;
  preferredAccommodation?: string;
}

export interface RideBookingInput {
  name: string;
  phone: string;
  email: string;
  serviceType: "Airport Pickup" | "Local Transport" | "Sightseeing Rides";
  pickupLocation: string;
  dropLocation: string;
  travelDate: string;
  passengers: number;
  vehiclePreference?: string;
  notes?: string;
}

export async function submitEnquiry(payload: EnquiryPayload): Promise<unknown> {
  if (!payload.name.trim() || !payload.email.trim() || !payload.phone.trim() || !payload.message.trim()) {
    throw new Error("Please fill in your name, email, phone number, and trip details.");
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(payload.email.trim())) {
    throw new Error("Please enter a valid email address.");
  }

  return apiPost<ApiItemResponse<unknown>, EnquiryPayload>("/api/enquiries", {
    ...payload,
    name: payload.name.trim(),
    email: payload.email.trim(),
    phone: payload.phone.trim(),
    message: payload.message.trim(),
  });
}

export async function submitCustomTripEnquiry(input: CustomTripInput): Promise<unknown> {
  const summaryLines = [
    `[Custom Trip Request — Varkala Holidays]`,
    input.preferredDestinations ? `Preferred Destinations: ${input.preferredDestinations}` : "",
    input.experiences.length > 0 ? `Selected Experiences: ${input.experiences.join(", ")}` : "",
    input.numberOfDays ? `Trip Duration: ${input.numberOfDays}` : "",
    input.peopleCount ? `Travellers: ${input.peopleCount}` : "",
    input.preferredDate ? `Preferred Date: ${input.preferredDate}` : "",
    input.budget ? `Estimated Budget: ${input.budget}` : "",
    input.additionalRequirements ? `Requirements: ${input.additionalRequirements}` : "",
  ].filter(Boolean);

  return submitEnquiry({
    name: input.name,
    email: input.email,
    phone: input.phone,
    whatsappNumber: input.phone,
    planningDate: input.preferredDate || undefined,
    adults: Number(input.peopleCount) || 1,
    duration: input.numberOfDays || undefined,
    interestedIn: [
      "Customized Package",
      ...(input.experiences.length > 0 ? input.experiences : ["Sightseeing Tours"]),
    ],
    preferredAccommodation: input.preferredAccommodation || undefined,
    howFound: "varkalaholidays.in",
    message: summaryLines.join("\n"),
  });
}

export async function submitRideEnquiry(input: RideBookingInput): Promise<unknown> {
  const summaryLines = [
    `[Book a Ride Enquiry — Varkala Holidays]`,
    `Service Type: ${input.serviceType}`,
    `Pickup Location: ${input.pickupLocation}`,
    `Drop Location: ${input.dropLocation}`,
    `Date: ${input.travelDate || "Flexible"}`,
    `Passengers: ${input.passengers}`,
    input.vehiclePreference ? `Vehicle Preference: ${input.vehiclePreference}` : "",
    input.notes ? `Notes: ${input.notes}` : "",
  ].filter(Boolean);

  const interestTag =
    input.serviceType === "Airport Pickup" ? "Airport Transfer" : "Sightseeing Tours";

  return submitEnquiry({
    name: input.name,
    email: input.email,
    phone: input.phone,
    whatsappNumber: input.phone,
    planningDate: input.travelDate || undefined,
    adults: Number(input.passengers) || 1,
    interestedIn: [interestTag],
    howFound: "varkalaholidays.in/book-a-ride",
    message: summaryLines.join("\n"),
  });
}

export function buildWhatsAppUrl(phoneOrWhatsapp: string | undefined, prefilledText?: string): string {
  const raw = phoneOrWhatsapp || DEFAULT_CONTACT.whatsapp;
  const digits = raw.replace(/[^0-9]/g, "");
  const base = `https://wa.me/${digits}`;
  if (!prefilledText) return base;
  return `${base}?text=${encodeURIComponent(prefilledText)}`;
}
