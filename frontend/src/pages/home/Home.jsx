import "./Home.css";
import { useState, useEffect } from "react";
import Hero from "./Hero";
import Steps from "./Steps";
import Land from "./Land";
import PortalBand from "./PortalBand";
import ButtonLink from "../../components/button/ButtonLink";
import ListingCard from "../../components/listing-card/ListingCard";
import AlertsForm from "../../components/alerts-form/AlertsForm";
import CtaBand from "../../components/cta-band/CtaBand";
import Editable from "../../components/editable/Editable";
import Reveal from "../../components/motion/Reveal";
import { loadList } from "../../api";
import { sortListings } from "../../listings";

// The homepage. Open homes come from the admin page's Homes tab. With none open, the sign up for
// availability alerts takes their place, right under the welcome.
const Home = () => {
    const [listings, setListings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [failed, setFailed] = useState(false);

    useEffect(() => {
        loadList("/api/listings", setListings, setLoading, setFailed);
    }, []);

    const open = sortListings(listings).filter((listing) => listing.status != "Leased");
    const hasHomes = !loading && !failed && open.length > 0;

    return (
        <main id="home" className="page">
            <Hero openCount={open.length} />

            {hasHomes ? (
                <section className="content-section home-homes">
                    <div className="inner">
                        <div className="home-homes-head">
                            <Reveal><Editable k="home.homes-title" as="h2">Open now.</Editable></Reveal>
                            <ButtonLink to="/listings" text="See every home" kind="line" />
                        </div>
                        <div className={"listing-grid count-" + Math.min(open.length, 3)}>
                            {open.slice(0, 3).map((listing, index) => (
                                <Reveal key={listing._id} delay={index * 0.1} y={44} amount={0.15}><ListingCard listing={listing} /></Reveal>
                            ))}
                        </div>
                    </div>
                </section>
            ) : <AlertsForm />}

            <Steps />
            <Land />
            <PortalBand />
            {hasHomes && <AlertsForm />}

            <CtaBand title={<Editable k="home.cta-title">Questions? Call us.</Editable>}>
                <ButtonLink to="/listings" text="See homes" kind="white" />
                <ButtonLink to="/contact" text="Send a message" kind="light" />
            </CtaBand>
        </main>
    );
};

export default Home;
