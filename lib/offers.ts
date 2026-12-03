import { whatsapp } from "./content";

export const furnitureOffers = {
  announcement: "Ask about our latest furniture offers",
  heading: "Discover Our Furniture Offers",
  introduction: "Bring home furniture that fits your space and budget. Tell us which pieces you like and ask about the offers currently available.",
  photoId: "furniture/corner-lounge-set",
  message: "Hello Srishty Interiors, I would like to know more about your furniture collections and available offers. Could you please share your best prices?",
};

export const offerEnquiry = whatsapp(furnitureOffers.message);

export function productEnquiry(productName: string) {
  return whatsapp(`Hello Srishty Interiors, I am interested in ${productName}. Could you please share the price, availability, actual product photos and more details?`);
}
