import "./Listings.css";
import { useState, useEffect } from "react";
import PageHero from "../../components/page-hero/PageHero";
import StatusMessage from "../../components/status-message/StatusMessage";
import ListingCard from "../../components/listing-card/ListingCard";
import AlertsForm from "../../components/alerts-form/AlertsForm";
import ButtonLink from "../../components/button/ButtonLink";
import CtaBand from "../../components/cta-band/CtaBand";
import Editable from "../../components/editable/Editable";
import Reveal from "../../components/motion/Reveal";
import { loadList } from "../../api";
import { sortListings } from "../../listings";

// The Homes page: every home that isn't hidden on the admin page's Homes tab.
// Open homes come first; leased ones show under them (until they're hidden), so people see what we rent.
const Listings = () => {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        loadList("/api/listings", setListings, setLoading, setFailed);
    }, []);

    const sorted = sortListings(listings);
    const open = sorted.filter((listing) => listing.status != "Leased");
    const leased = sorted.filter((listing) => listing.status == "Leased");
    const cards = (list) => (
        <div className="listing-grid">
            {list.map((listing, index) => <Reveal key={listing._id} delay={(index % 3) * 0.08} y={40} amount={0.12}><ListingCard listing={listing} /></Reveal>)}
        </div>
    );

    return (
        <main id="listings" className="page">
            <PageHero
                title={<Editable k="listings.title">Homes for rent.</Editable>}
                intro={<Editable k="listings.intro">Every home here is ours, and every one is a long-term rental in Chesterfield County, South Carolina.</Editable>}>
                <div className="button-row">
                    <ButtonLink to="/apply" text="What you’ll need to apply" kind="line" />
                </div>
            </PageHero>

            <section className="content-section">
                <div className="inner">
                    {loading && <StatusMessage kind="loading" title="Loading homes..." text="Just a moment." />}
                    {failed && <StatusMessage kind="error" title="The homes didn’t load" text="Refresh the page to try again, or call us and we’ll tell you what’s open." />}

                    {!loading && !failed && open.length == 0 && (
                        <div className="listings-empty">
                            <h2><Editable k="listings.empty-title">Every home is leased right now.</Editable></h2>
                            <Editable k="listings.empty-text" as="p" className="lead">Leave your email below, and we’ll write to you when one opens up.</Editable>
                        </div>
                    )}

                    {open.length > 0 && cards(open)}

                    {leased.length > 0 && (
                        <div className="listings-leased">
                            <h2><Editable k="listings.leased-title">Recently leased</Editable></h2>
                            {cards(leased)}
                        </div>
                    )}
                </div>
            </section>

            <AlertsForm />
            <CtaBand title={<Editable k="listings.cta-title">Want to ask about a home? Call us.</Editable>} />
        </main>
    );
};

export default Listings;
