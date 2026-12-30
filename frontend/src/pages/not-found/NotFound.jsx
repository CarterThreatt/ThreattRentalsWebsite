import PageHero from "../../components/page-hero/PageHero";
import ButtonLink from "../../components/button/ButtonLink";
import axios from "axios";
import { useState, useEffect } from "react";
import { getRedirects, findRedirect } from "../../components/redirects/Redirector";
import { useLocation } from "react-router-dom";
import { API_URL } from "../../config";

// Any address the site doesn't have
// The address is noted for the admin page's Redirects tab ("Addresses people tried"), so broken
// links can be found and fixed. It waits a moment first, in case a redirect is about to take over.
const NotFound = () => {
    const location = useLocation();
    // "checking" until the redirects load, then "missing" or "redirecting"
    const [status, setStatus] = useState("checking");

    useEffect(() => {
        let current = true;
        setStatus("checking");
        getRedirects().then((redirects) => {
            if (current) {
                setStatus(findRedirect(redirects, location.pathname, location.search) ? "redirecting" : "missing");
            }
        });
        return () => {
            current = false;
        };
    }, [location.pathname, location.search]);

    useEffect(() => {
        if (status != "missing") {
            return;
        }
        const tried = location.pathname + location.search;
        const timer = setTimeout(() => {
            if (window.location.pathname + window.location.search != tried) {
                return;
            }
            axios.post(API_URL + "/api/missing", { path: tried, referrer: document.referrer }).catch(() => {});
        }, 2000);
        return () => clearTimeout(timer);
    }, [status, location.pathname, location.search]);

    // nothing shows while checking or while a redirect takes over, just the page's empty space
    if (status != "missing") {
        return <main className="page not-found-waiting" aria-busy="true"></main>;
    }

    return (
        <main className="page">
            <PageHero title="We can’t find that page." intro="It may have moved. These should help.">
                <div className="button-row not-found-buttons">
                    <ButtonLink to="/" text="Go to the homepage" />
                    <ButtonLink to="/listings" text="See homes" kind="line" />
                    <ButtonLink to="/contact" text="Contact us" kind="line" />
                </div>
            </PageHero>
        </main>
    );
};

export default NotFound;
