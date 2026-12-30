import "./Listing.css";
import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import StatusMessage from "../../components/status-message/StatusMessage";
import PhotoViewer from "../../components/photo-viewer/PhotoViewer";
import SmartImage from "../../components/smart-image/SmartImage";
import Button from "../../components/button/Button";
import ButtonLink from "../../components/button/ButtonLink";
import EqualHousing from "../../components/equal-housing/EqualHousing";
import Editable from "../../components/editable/Editable";
import { loadList, imageUrl, thumbUrl } from "../../api";
import { money, facts, coverOf, canApply, applyLink, contactToApply, statusClass, lines } from "../../listings";
import { fullDate } from "../../dates";
import { useSite, telLink } from "../../site";

// One home's own page (/listings/12-example-rd): its photos, rent, details and the Apply button.
// Everything here comes from the admin page's Homes tab. The words in the side box about applying
// are the same on every listing and are changed with "Edit this page".
const Listing = () => {
    const site = useSite();
    const { slug } = useParams();
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [failed, setFailed] = useState(false);
    // the photo open in the full size viewer (-1 when it's closed)
    const [viewing, setViewing] = useState(-1);

    useEffect(() => {
        loadList("/api/listings", setListings, setLoading, setFailed);
    }, []);

    const listing = listings.find((item) => item.slug == slug);

    // the page's title in the browser tab and in link previews
    useEffect(() => {
        if (listing) {
            document.title = listing.title + (listing.status == "Leased" ? " (Leased)" : " for Rent") + " | Threatt Rentals";
        }
    }, [listing]);

    if (loading) {
        return <main className="page"><section className="content-section"><div className="inner"><StatusMessage kind="loading" title="Loading this home..." text="Just a moment." /></div></section></main>;
    }
    if (failed || !listing) {
        return (
            <main className="page">
                <section className="content-section">
                    <div className="inner listing-missing">
                        <h1>{failed ? "This home didn’t load" : "We couldn’t find that home"}</h1>
                        <p className="lead">{failed ? "Check your connection and refresh the page to try again." : "It may have been leased and taken down. Here’s everything available now."}</p>
                        <div className="button-row"><ButtonLink to="/listings" text="See homes" /></div>
                    </div>
                </section>
            </main>
        );
    }

    // the cover first, then the rest in the order set on the admin page
    const photos = listing.photos && listing.photos.length > 0
        ? [...(listing.cover && listing.photos.includes(listing.cover) ? [listing.cover] : []), ...listing.photos.filter((photo) => photo != listing.cover)]
        : [];
    const paragraphs = String(listing.description || "").split(/\n\s*\n/).map((part) => part.trim()).filter((part) => part);
    const features = lines(listing.features);
    const openToApply = canApply(listing);

    return (
        <main id="listing" className="page">
            <section className="listing-top">
                <div className="inner">
                    <Link className="listing-back" to="/listings">&larr; All homes</Link>

                    <div className={"listing-photos count-" + Math.min(photos.length, 5)}>
                        {photos.length == 0 && (
                            <div className="listing-photo listing-photo-main"><img src={coverOf(listing)} alt={listing.title} /></div>
                        )}
                        {photos.slice(0, 5).map((photo, index) => (
                            <button type="button" key={photo} className={"listing-photo" + (index == 0 ? " listing-photo-main" : "")} onClick={() => setViewing(index)} aria-label={"See photo " + (index + 1) + " of " + photos.length + " larger"}>
                                <SmartImage src={index == 0 ? imageUrl(photo) : thumbUrl(photo)} alt="" />
                                {index == 4 && photos.length > 5 && <span className="listing-photo-more">+{photos.length - 5} photos</span>}
                            </button>
                        ))}
                        {photos.length > 1 && <button type="button" className="listing-photos-all" onClick={() => setViewing(0)}>See all {photos.length} photos</button>}
                    </div>
                </div>
            </section>

            <section className="content-section listing-body">
                <div className="inner listing-grid-detail">
                    <div className="listing-main">
                        <span className={"listing-status status-" + statusClass(listing.status)}>{listing.status}</span>
                        <h1>{listing.title}</h1>
                        {(listing.address || listing.city) && <p className="listing-address">{[listing.address != listing.title ? listing.address : "", listing.city].filter((part) => part).join(", ")}</p>}

                        <div className="listing-facts">
                            {facts(listing).map((fact) => <span key={fact}>{fact}</span>)}
                            {listing.available_date && listing.status != "Leased" && <span>Available {fullDate(listing.available_date)}</span>}
                        </div>

                        {listing.summary && <p className="lead listing-summary">{listing.summary}</p>}

                        {paragraphs.length > 0 && (
                            <div className="prose listing-description">
                                {paragraphs.map((part, index) => <p key={index}>{part}</p>)}
                            </div>
                        )}

                        {features.length > 0 && (
                            <div className="listing-block">
                                <h2>Features</h2>
                                <ul className="listing-features">
                                    {features.map((feature) => <li key={feature}>{feature}</li>)}
                                </ul>
                            </div>
                        )}

                        {(listing.utilities || listing.pets) && (
                            <div className="listing-block listing-notes">
                                {listing.utilities && <div><h3>Utilities</h3><p>{listing.utilities}</p></div>}
                                {listing.pets && <div><h3>Pets</h3><p>{listing.pets}</p></div>}
                            </div>
                        )}
                    </div>

                    <aside className="listing-side">
                        <div className="listing-card-side">
                            <p className="listing-side-rent">{listing.rent ? money(listing.rent) : "Call for rent"}{listing.rent ? <small> a month</small> : null}</p>
                            {listing.deposit ? <p className="listing-side-line">Security deposit {money(listing.deposit)}</p> : null}

                            {openToApply ? (
                                <>
                                    {applyLink(listing, site) ? <Button href={applyLink(listing, site)} text="Apply for this home" /> : <ButtonLink to={contactToApply(listing)} text="Ask to apply" />}
                                    <Editable k="listing.apply-note" rich className="listing-side-note">
                                        <p>It’s free to apply. Once we’ve read your application, we’ll set a time for you to see the home.</p>
                                    </Editable>
                                    <Link className="listing-side-link" to="/apply">What you’ll need to apply &rarr;</Link>
                                </>
                            ) : (
                                <>
                                    <p className="listing-side-note">This home is leased. See what’s open now, or leave your email on the Homes page and we’ll write to you when one opens up.</p>
                                    <ButtonLink to="/listings" text="See homes" />
                                </>
                            )}
                        </div>

                        <div className="listing-side-ask">
                            <p>Questions about this home?</p>
                            <a className="listing-side-phone" href={telLink(site.phone)}>{site.phone}</a>
                            <Link to={"/contact?topic=A home for rent&message=" + encodeURIComponent("I have a question about " + listing.title + ": ")}>Send a message</Link>
                        </div>

                        <p className="listing-fair"><EqualHousing /> Equal Housing Opportunity</p>
                    </aside>
                </div>
            </section>

            {viewing >= 0 && photos.length > 0 && (
                <PhotoViewer photos={photos} index={viewing} title={listing.title} showPhoto={setViewing} closeViewer={() => setViewing(-1)} />
            )}
        </main>
    );
};

export default Listing;
