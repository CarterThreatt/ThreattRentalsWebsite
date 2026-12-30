import images from "./images";
import { imageUrl, thumbUrl } from "./api";

// Little helpers every listing page and card uses, so a listing reads the same everywhere.

// 1100 -> "$1,100"
export const money = (amount) => (amount || amount === 0 ? "$" + Number(amount).toLocaleString("en-US") : "");

// 2 -> "2 beds", 1.5 -> "1.5 baths", and the square feet. Empty ones are left out.
export const facts = (listing) => {
    const list = [];
    if (listing.beds || listing.beds === 0) list.push(listing.beds == 0 ? "Studio" : listing.beds + (listing.beds == 1 ? " bed" : " beds"));
    if (listing.baths) list.push(listing.baths + (listing.baths == 1 ? " bath" : " baths"));
    if (listing.sqft) list.push(Number(listing.sqft).toLocaleString("en-US") + " sq ft");
    return list;
};

// the picture on the listing's card: its cover, else its first photo, else the brand placeholder
export const coverOf = (listing, small) => {
    const photo = listing.cover || (listing.photos && listing.photos[0]);
    if (!photo) return images.listingPlaceholder;
    return small ? thumbUrl(photo) : imageUrl(photo);
};

// Available and Coming Soon can be applied for; Leased only shows so people see what we have
export const canApply = (listing) => listing.status != "Leased";

// the home's own application link, or the one on the admin page's Site Details tab. With neither, it's empty,
// and the Apply button opens the Contact page with the home's name filled in (contactToApply).
export const applyLink = (listing, site) => (listing && listing.apply_url) || site.apply_url || "";
export const contactToApply = (listing) => "/contact?topic=Applying" + (listing ? "&message=" + encodeURIComponent("I’d like to apply for " + listing.title + ".") : "");

// "available-now", "coming-soon" or "leased", for the colored badge
export const statusClass = (status) => String(status || "").toLowerCase().replace(/\s+/g, "-");

// the order the Homes page shows them in: open homes first, then coming soon, then leased
const rank = { "Available": 0, "Coming Soon": 1, "Leased": 2 };
export const sortListings = (list) => [...list].sort((a, b) => (rank[a.status] ?? 3) - (rank[b.status] ?? 3) || (a.order || 0) - (b.order || 0));

// text with one item per line (like the features box on the admin page) -> a list
export const lines = (text) => String(text || "").split("\n").map((line) => line.replace(/^[-•*]\s*/, "").trim()).filter((line) => line);
