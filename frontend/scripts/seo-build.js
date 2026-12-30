// Runs right after "react-scripts build" (see "build" in package.json).
// Search engines and link previews (Facebook, iMessage, texts) read a page's HTML before any
// JavaScript runs, so this writes each page its own copy of index.html with its title, description,
// share picture and Google's structured data already in it. It also writes sitemap.xml and robots.txt.
// Everything comes from the admin page's SEO tab, through the server.
// If the server can't be reached, it tries again for about 5 minutes (the server may still be
// starting: the first time on Render, both are built at once). After that the build still
// finishes; pages just use the site-wide tags.
const fs = require("fs");
const path = require("path");
const prerender = require("./prerender");

const BUILD = process.env.BUILD_PATH ? path.resolve(process.env.BUILD_PATH) : path.join(__dirname, "..", "build");

// the same server address the site uses (LIVE_API in src/config.js)
const apiUrl = () => {
    if (process.env.REACT_APP_API_URL) {
        return process.env.REACT_APP_API_URL;
    }
    const config = fs.readFileSync(path.join(__dirname, "..", "src", "config.js"), "utf8");
    return (config.match(/LIVE_API\s*=\s*['"]([^'"]+)['"]/) || [])[1];
};

const API = apiUrl();

const wait = (seconds) => new Promise((done) => setTimeout(done, seconds * 1000));

const getJson = async (route) => {
    const response = await fetch(API + route);
    if (!response.ok) {
        throw new Error(route + " answered " + response.status);
    }
    return response.json();
};

const escape = (text) => String(text == null ? "" : text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const imageUrl = (name) => (!name ? "" : name.startsWith("http") ? name : API + "/images/" + name);

const pageHtml = (template, tags) => {
    let html = template.replace(/<title>[\s\S]*?<\/title>/, "");
    html = html.replace(/<meta name="description"[^>]*>/, "");
    return html.replace("</head>", tags + "</head>");
};

const tagsFor = (site, page, extraJson) => {
    const url = site.url + (page.path == "/" ? "/" : page.path);
    const image = imageUrl(page.image || site.image);
    const lines = [
        "<title>" + escape(page.fullTitle) + "</title>",
        '<meta name="description" content="' + escape(page.description || site.description) + '">',
        '<link rel="canonical" href="' + escape(url) + '">',
        '<meta property="og:site_name" content="' + escape(site.name) + '">',
        '<meta property="og:type" content="website">',
        '<meta property="og:title" content="' + escape(page.fullTitle) + '">',
        '<meta property="og:description" content="' + escape(page.description || site.description) + '">',
        '<meta property="og:url" content="' + escape(url) + '">',
        image ? '<meta property="og:image" content="' + escape(image) + '">' : "",
        '<meta name="twitter:card" content="summary_large_image">',
        page.hidden ? '<meta name="robots" content="noindex">' : "",
        page.path == "/" && site.google ? '<meta name="google-site-verification" content="' + escape(site.google) + '">' : ""
    ];
    (extraJson || []).forEach((data) => {
        lines.push('<script type="application/ld+json">' + JSON.stringify(data).replace(/</g, "\\u003c") + "</script>");
    });
    return lines.filter((line) => line).join("");
};

const writePage = (route, html) => {
    if (route == "/") {
        fs.writeFileSync(path.join(BUILD, "index.html"), html);
        return;
    }
    const folder = path.join(BUILD, route);
    fs.mkdirSync(folder, { recursive: true });
    fs.writeFileSync(path.join(folder, "index.html"), html);
};

const run = async () => {
    const template = fs.readFileSync(path.join(BUILD, "index.html"), "utf8");
    let seo;
    // the server may be restarting: try 10 times, 30 seconds apart
    for (let attempt = 1; attempt <= 10 && !seo; attempt++) {
        try {
            seo = await getJson("/api/seo");
        } catch (error) {
            if (attempt == 10) {
                console.log("SEO: couldn't reach the server (" + error.message + "), so pages keep the site-wide tags");
                return;
            }
            console.log("SEO: the server didn't answer (" + error.message + "), trying again in 30 seconds (" + attempt + " of 10)");
            await wait(30);
        }
    }
    const listings = (await getJson("/api/listings").catch(() => [])).filter((listing) => !listing.hidden);
    const site = seo.site;
    // the phone, email and links from the admin page's Site Details tab
    const details = await getJson("/api/settings/details").catch(() => ({}));
    const today = new Date().toISOString().slice(0, 10);

    // Google's description of the company itself
    const organization = {
        "@context": "https://schema.org",
        "@type": "RealEstateAgent",
        name: site.name,
        url: site.url + "/",
        logo: site.url + "/icon-512.png",
        image: imageUrl(site.image),
        description: site.description,
        legalName: "Threatt Rentals, LLC",
        ...(details.phone ? { telephone: details.phone } : {}),
        ...(details.email ? { email: details.email } : {}),
        areaServed: { "@type": "AdministrativeArea", name: details.area || "Chesterfield County, South Carolina" },
        sameAs: [details.facebook, details.instagram].filter((link) => link)
    };

    // a home for rent, so Google knows what it is, where it is and what it rents for
    const listingData = (listing) => ({
        "@context": "https://schema.org",
        "@type": "SingleFamilyResidence",
        name: listing.title,
        description: listing.summary || "",
        url: site.url + "/listings/" + listing.slug,
        image: (listing.photos && listing.photos.length > 0 ? listing.photos : [site.image]).slice(0, 6).map((photo) => imageUrl(photo)),
        address: { "@type": "PostalAddress", streetAddress: listing.address || listing.title, ...(listing.city ? { addressLocality: String(listing.city).split(",")[0].trim() } : {}), addressRegion: "SC", addressCountry: "US" },
        ...(listing.beds || listing.beds === 0 ? { numberOfBedrooms: listing.beds } : {}),
        ...(listing.baths ? { numberOfBathroomsTotal: listing.baths } : {}),
        ...(listing.sqft ? { floorSize: { "@type": "QuantitativeValue", value: listing.sqft, unitCode: "FTK" } } : {})
    });

    const sitemap = [];
    seo.pages.forEach((page) => {
        const full = { ...page, fullTitle: page.path == "/" ? (page.title || site.name) : (page.title || page.name) + " | " + site.name };
        const json = [];
        if (page.path == "/") {
            json.push(organization);
        }
        if (page.path == "/listings") {
            listings.filter((listing) => listing.status != "Leased").forEach((listing) => json.push(listingData(listing)));
        }
        writePage(page.path, pageHtml(template, tagsFor(site, full, json)));
        if (!page.hidden) {
            sitemap.push(page.path);
        }
    });

    // a page for each listing, with its cover as the share picture
    listings.forEach((listing) => {
        const route = "/listings/" + listing.slug;
        const facts = [listing.beds ? listing.beds + " bed" : "", listing.baths ? listing.baths + " bath" : "", listing.rent ? "$" + Number(listing.rent).toLocaleString("en-US") + "/month" : ""].filter((part) => part).join(", ");
        const page = {
            path: route,
            fullTitle: listing.title + (listing.status == "Leased" ? " (Leased)" : " for Rent") + " | " + site.name,
            description: listing.summary || (listing.title + " in " + (listing.city || "Chesterfield County, SC") + (facts ? ": " + facts : "") + "."),
            image: listing.cover || (listing.photos && listing.photos[0]) || ""
        };
        writePage(route, pageHtml(template, tagsFor(site, page, [listingData(listing)])));
        if (listing.status != "Leased") {
            sitemap.push(route);
        }
    });

    // Redirects from the admin page: a small page at each old address that forwards right away.
    // Google treats an instant forward like a permanent move. ("Everything under it" redirects and
    // ones with a ? in them are handled by the website itself instead.)
    const redirects = await getJson("/api/redirects").catch(() => []);
    const moved = new Set();
    redirects.filter((item) => !item.prefix && !item.from.includes("?")).forEach((item) => {
        const target = item.to.startsWith("/") ? site.url + item.to : item.to;
        const html = '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>This page has moved</title>' +
            '<meta name="robots" content="noindex"><link rel="canonical" href="' + escape(target) + '">' +
            '<meta http-equiv="refresh" content="0; url=' + escape(item.to) + '">' +
            "<script>try{navigator.sendBeacon(" + JSON.stringify(API + "/api/redirects/" + item._id + "/used") + ")}catch(e){}" +
            "location.replace(" + JSON.stringify(item.to).replace(/</g, "\\u003c") + ");</script>" +
            '</head><body><p>This page has moved. <a href="' + escape(item.to) + '">Continue</a></p></body></html>';
        writePage(item.from, html);
        moved.add(item.from);
    });
    if (redirects.length > 0) {
        console.log("Redirects: wrote " + moved.size + " forwarding pages");
    }
    // a page that now redirects isn't listed for Google anymore
    const listed = sitemap.filter((route) => !moved.has(route));

    fs.writeFileSync(path.join(BUILD, "sitemap.xml"),
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        listed.map((route) => "  <url><loc>" + escape(site.url + (route == "/" ? "/" : route)) + "</loc><lastmod>" + today + "</lastmod></url>").join("\n") +
        "\n</urlset>\n");
    fs.writeFileSync(path.join(BUILD, "robots.txt"), "User-agent: *\nAllow: /\nDisallow: /admin\n\nSitemap: " + site.url + "/sitemap.xml\n");

    console.log("SEO: wrote " + listed.length + " pages to the sitemap, plus robots.txt");

    // build each page's words into its HTML (see prerender.js)
    await prerender(BUILD, template, listed);
};

run().catch((error) => {
    // never fail the site's build over SEO
    console.log("SEO: skipped (" + error.message + ")");
});
