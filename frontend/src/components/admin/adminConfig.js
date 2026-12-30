import { longDate } from "../../dates";

// Everything the admin page needs to know about each collection: where the server keeps it,
// which boxes the form has, and the line that shows for each item in the list.
// The form, the checks and the list are all built from this, so adding a field only happens here.
// (The server checks the same things again with Joi in index.js.)

const adminConfig = [
    {
        key: "listings",
        group: "Homes",
        section: "listings",
        tab: "Homes",
        keywords: "homes rentals properties houses for rent available leased photos",
        path: "/api/listings",
        singular: "home",
        sortable: true,
        // adds a Photos button to each listing for uploading, ordering and removing its photos
        photos: true,
        // a new listing's web address fills itself in from its name
        slugFrom: "title",
        intro: "The homes on the Homes page. Available and Coming Soon homes show first; Leased homes show under them, marked leased, until you hide them. Use each home’s Photos button to add its pictures.",
        fields: [
            { name: "title", label: "Name", type: "text", required: true, min: 3, max: 80, hint: "Usually the street address, like 12 Example Rd" },
            { name: "slug", label: "Web address", type: "text", required: true, min: 3, max: 120, hint: "The end of the home’s link: threattrentals.com/listings/this-part. Lowercase letters, numbers and dashes. It fills in from the name." },
            { name: "status", label: "Status", type: "select", required: true, options: ["Available", "Coming Soon", "Leased"] },
            { name: "address", label: "Street address", type: "text", max: 160, hint: "Optional, if it’s different from the name" },
            { name: "city", label: "City", type: "text", max: 80, hint: "Like Jefferson" },
            { name: "rent", label: "Monthly rent", type: "number", hint: "Whole dollars, like 1100. Leave empty to show Call for rent." },
            { name: "deposit", label: "Security deposit", type: "number", hint: "Optional. Whole dollars." },
            { name: "beds", label: "Bedrooms", type: "number", hint: "0 shows as Studio" },
            { name: "baths", label: "Bathrooms", type: "number", hint: "Like 2 or 1.5" },
            { name: "sqft", label: "Square feet", type: "number", hint: "Optional" },
            { name: "available_date", label: "Available on", type: "date", hint: "Optional. Leave empty if it’s ready now." },
            { name: "summary", label: "Short summary", type: "textarea", rows: "2", max: 300, hint: "One or two sentences at the top of the home’s page." },
            { name: "description", label: "Description", type: "textarea", rows: "8", max: 8000, hint: "Optional. Leave a blank line between paragraphs." },
            { name: "features", label: "Features", type: "textarea", rows: "6", max: 3000, hint: "Optional. One per line, like Washer and dryer hookups." },
            { name: "utilities", label: "Utilities", type: "textarea", rows: "2", max: 300, hint: "Optional. Like Water included." },
            { name: "pets", label: "Pets", type: "text", max: 200, hint: "Optional. Like Pets welcome with a pet fee." },
            { name: "apply_url", label: "Application link", type: "url", url: true, hint: "This home’s own application page, starting with https://. Empty uses the application link on the Site Details tab, and if that’s empty too, the button opens the Contact page." },
            { name: "hidden", label: "Hide this home from the website", type: "checkbox" }
        ],
        title: (item) => item.title,
        detail: (item) => item.status + (item.rent ? " · $" + Number(item.rent).toLocaleString("en-US") + "/month" : "") + (item.beds || item.beds === 0 ? " · " + item.beds + " bd" : "") + (item.baths ? " / " + item.baths + " ba" : "") + " · " + (item.photos ? item.photos.length : 0) + " photos"
    },
    {
        key: "people",
        group: "People",
        section: "people",
        tab: "Our Team",
        keywords: "team staff people bios owners headshots",
        path: "/api/people",
        singular: "team member",
        sortable: true,
        intro: "“Who you’ll talk to” on the About page. Drag people into the order they should show.",
        fields: [
            { name: "name", label: "Name", type: "text", required: true, min: 3, max: 60 },
            { name: "title", label: "Title", type: "text", max: 60, hint: "Optional. Like Owner or Director of Operations" },
            { name: "email", label: "Email", type: "email", max: 120, hint: "Optional. Shows when someone taps their photo." },
            { name: "img_url", label: "Photo", type: "image", hint: "Optional. A square photo looks best." },
            { name: "bio", label: "Bio", type: "textarea", rows: "8", max: 5000, hint: "Optional. Shows when someone taps their photo. Leave a blank line between paragraphs." }
        ],
        title: (item) => item.name,
        detail: (item) => (item.title || "Team") + (item.email ? " · " + item.email : "")
    },
    {
        // its own page (PagesAdmin): editing happens on the site itself
        key: "pages",
        group: "Website",
        section: "pages",
        tab: "Page Text",
        keywords: "words photos edit this page wording"
    },
    {
        // its own page (DetailsAdmin): the phone number, email, address and links used all over the site
        key: "details",
        group: "Website",
        section: "details",
        tab: "Site Details",
        keywords: "phone number email address tenant portal link application link facebook instagram contact"
    },
    {
        // its own page (LegalAdmin): the /legal page, with its own permission
        key: "legal",
        group: "Website",
        section: "legal",
        tab: "Legal Pages",
        keywords: "privacy policy cookies terms"
    },
    {
        // its own page (SiteImagesAdmin): upload a picture under a name you choose and get its link
        key: "site-images",
        group: "Website",
        section: "site-images",
        tab: "Site Images",
        keywords: "upload pictures files logo link url server images"
    },
    {
        // its own page (RedirectsAdmin)
        key: "redirects",
        group: "Search & Links",
        section: "redirects",
        tab: "Redirects",
        keywords: "broken links 404 old addresses"
    },
    {
        // its own page (SeoAdmin), not a list
        key: "seo",
        group: "Search & Links",
        section: "seo",
        tab: "SEO",
        keywords: "google search analytics titles descriptions sitemap"
    },
    {
        // its own page (FormsAdmin): reading and answering messages
        key: "forms",
        group: "Inbox",
        section: "forms",
        tab: "Messages",
        keywords: "contact inbox emails submissions forms"
    },
    {
        // its own page (FormSettingsAdmin): where each form sends and its confirmation email
        key: "form-settings",
        group: "Website",
        section: "form-settings",
        tab: "Form Settings",
        keywords: "forms emails recipients confirmation contact form send to"
    },
    {
        key: "announcements",
        group: "Website",
        section: "announcements",
        tab: "Announcements",
        keywords: "banners strips now leasing notices",
        path: "/api/announcements",
        singular: "announcement",
        sortable: true,
        toggle: "active",
        intro: "The colored strips at the top of the site, like Homes for rent. Turn one off to keep it for next time.",
        fields: [
            { name: "title", label: "Title", type: "text", required: true, min: 2, max: 60, hint: "The bold words, like Homes for rent" },
            { name: "details", label: "Details", type: "text", max: 120, hint: "Optional. Like 2 bed, 2 bath in Jefferson" },
            { name: "button_text", label: "Button text", type: "text", max: 30, hint: "Optional. Like See homes" },
            { name: "link_url", label: "Button link", type: "text", url: true, hint: "A full link starting with https://, or a page on this site like /listings" },
            { name: "theme", label: "Color", type: "select", required: true, options: ["Black", "Cream", "Soft tan", "Khaki", "Burlap"] },
            { name: "icon", label: "Icon", type: "select", required: true, options: ["House", "Key", "Sparkle", "Snowflake", "Star", "None"] },
            { name: "start_date", label: "Start showing on", type: "date", hint: "Optional. Leave empty to start now." },
            { name: "end_date", label: "Stop showing after", type: "date", hint: "Optional. It hides itself after this day." },
            { name: "show_on", label: "Where", type: "select", required: true, options: ["Homepage", "Every page"] },
            { name: "active", label: "Turned on", type: "checkbox" }
        ],
        title: (item) => item.title,
        detail: (item) => item.show_on + (item.start_date ? " · from " + longDate(item.start_date) : "") + (item.end_date ? " · until " + longDate(item.end_date) : "")
    },
    {
        // its own page (PhotosAdmin), not a list
        key: "photos",
        group: "Website",
        section: "photos",
        tab: "Photo Focus",
        keywords: "crop photo position"
    }
];

// the values an empty form starts with
export const emptyValues = (fields) => {
    const values = {};
    fields.forEach((field) => {
        if (field.name == "active") {
            // a new announcement starts turned on
            values[field.name] = true;
        } else if (field.type == "checkbox") {
            values[field.name] = false;
        } else if (field.name == "theme") {
            values[field.name] = "Khaki";
        } else if (field.name == "icon") {
            values[field.name] = "House";
        } else if (field.name == "status") {
            // a new listing starts as an open home
            values[field.name] = "Available";
        } else if (field.name == "city") {
            values[field.name] = "";
        } else if (field.name == "show_on") {
            values[field.name] = "Homepage";
        } else if (field.name == "order") {
            values[field.name] = "100";
        } else if (field.name == "year") {
            values[field.name] = String(new Date().getFullYear());
        } else {
            values[field.name] = "";
        }
    });
    return values;
};

export default adminConfig;
