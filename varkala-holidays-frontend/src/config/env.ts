export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/+$/, "");

export const SITE_URL = (import.meta.env.VITE_SITE_URL || "https://varkalaholidays.in").replace(
  /\/+$/,
  ""
);

export const BRAND_NAME = "Varkala Holidays";
export const BRAND_SUBTITLE = "BY VILLA LEMON";

export const DEFAULT_CONTACT = {
  phone: "+91 73560 85055",
  whatsapp: "+91 73560 85055",
  email: "villalemonhomestay@gmail.com",
  address: "Villa Lemon, Kurakkanni, Varkala, Thiruvananthapuram, Kerala, India - 695141",
  receptionHours: "Mon - Sun, 7:00 AM - 10:00 PM",
  googleMapsLink: "https://maps.google.com/?q=Villa+Lemon+Kurakkanni+Varkala+Kerala",
};
