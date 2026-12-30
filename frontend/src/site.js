import { createContext, useContext } from "react";

// The phone number, email, address and outside links used across the site.
// They're changed on the admin page's Site Details tab. These are the starting values,
// shown for the moment before the saved ones load (server/index.js has the same list).
const site = {
    name: "Threatt Rentals",
    legalName: "Threatt Rentals, LLC",
    phone: "843-942-9205",
    // the number on the Tenants page for repairs that can't wait
    emergency_phone: "843-942-9205",
    email: "contact@threattrentals.com",
    address_1: "PO Box 11001",
    address_2: "Columbia, SC 29211",
    area: "Chesterfield County, South Carolina",
    portal_url: "https://portal.threattrentals.com",
    // the application portal. Empty: Apply buttons open the Contact page with "Applying" picked
    apply_url: "",
    // where the availability alerts form sends sign ups: the Threatt Rentals sign-up form in Rafter
    rafter_signup: "https://app.rafterrentals.com/api/public/newsletter-forms/722f3c3d-b0c6-4128-9b25-88a63fdf4e21/subscribe",
    facebook: "",
    instagram: ""
};

// Layout loads the saved details once and shares them with every page through this
export const SiteContext = createContext(site);
export const useSite = () => useContext(SiteContext);

// "843-942-9205" -> "tel:8439429205"
export const telLink = (phone) => "tel:" + String(phone || "").replace(/[^0-9+]/g, "");

export default site;
