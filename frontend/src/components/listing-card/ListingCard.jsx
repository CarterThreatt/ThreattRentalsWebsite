import "./ListingCard.css";
import { Link } from "react-router-dom";
import SmartImage from "../smart-image/SmartImage";
import { money, facts, coverOf, statusClass } from "../../listings";

// One home on the Homes page and the homepage: its photo, status, rent and size.
// The whole card opens the home's own page.
const ListingCard = (props) => {
    const listing = props.listing;
    return (
        <Link to={"/listings/" + listing.slug} className={"listing-card is-" + statusClass(listing.status)}>
            <span className="listing-card-photo">
                <SmartImage src={coverOf(listing, true)} alt={listing.title} loading="lazy" />
                <span className={"listing-status status-" + statusClass(listing.status)}>{listing.status}</span>
            </span>
            <span className="listing-card-text">
                <span className="listing-card-rent">{listing.rent ? <>{money(listing.rent)}<small> a month</small></> : "Call for rent"}</span>
                <span className="listing-card-title">{listing.title}{listing.city ? ", " + listing.city : ""}</span>
                {facts(listing).length > 0 && <span className="listing-card-facts">{facts(listing).join("  ·  ")}</span>}
                <span className="listing-card-go" aria-hidden="true">
                    <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </span>
            </span>
        </Link>
    );
};

export default ListingCard;
