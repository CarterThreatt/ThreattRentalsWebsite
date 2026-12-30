import logoBlack from "./assets/logo-black.svg";
import logoWhite from "./assets/logo-white.svg";
import iconBlack from "./assets/icon-black.svg";
import iconTan from "./assets/icon-tan.svg";
import listingPlaceholder from "./assets/listing-placeholder.svg";
import { API_URL } from "./config";

// The brand's own artwork, straight from the Threatt Rentals brand files (Logos folder).
// It's part of the site itself, so it shows right away and stays sharp at any size.
// Photos of homes and people are uploaded on the admin page and live on the server instead.
const images = {
    logoBlack: logoBlack,
    logoWhite: logoWhite,
    iconBlack: iconBlack,
    iconTan: iconTan,
    // the drone photo of farmland in Chesterfield County (DJI_0164). It lives on the server, so it can be swapped
    // on the Site Images tab, or on the page itself with "Edit this page".
    farmland: API_URL + "/images/site-farmland.jpg",
    // what a home shows until it has photos
    listingPlaceholder: listingPlaceholder
};

export default images;
