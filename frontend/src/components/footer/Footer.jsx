import "./Footer.css";
import { Link } from "react-router-dom";
import images from "../../images";
import { useSite, telLink } from "../../site";
import Editable from "../editable/Editable";
import ThemeToggle from "../theme-toggle/ThemeToggle";
import EqualHousing from "../equal-housing/EqualHousing";
import FieldRows from "../motion/FieldRows";
import { useDrive } from "../motion/useDrive";

const renting = [
    { title: "Homes for rent", to: "/listings" },
    { title: "How to apply", to: "/apply" },
    { title: "About us", to: "/about" },
    { title: "Contact", to: "/contact" }
];

const Footer = () => {
    const site = useSite();
    const drive = useDrive(0.6);
    return (
        <footer className="footer">
            <div className="inner">
                <div className="footer-top">
                    <div className="footer-brand">
                        {/* both logos are on the page; index.css shows the light one in dark mode */}
                        <img className="footer-logo logo-light" src={images.logoBlack} alt="Threatt Rentals" />
                        <img className="footer-logo logo-dark" src={images.logoWhite} alt="Threatt Rentals" />
                        <Editable k="site.footer-tag" as="p" className="footer-tag">Rental homes in Chesterfield County, South Carolina, owned and looked after by a local family.</Editable>
                    </div>

                    <nav className="footer-links" aria-label="Footer">
                        <div>
                            <p className="footer-heading">Renting</p>
                            {renting.map((link) => <Link key={link.to} to={link.to}>{link.title}</Link>)}
                        </div>
                        <div>
                            <p className="footer-heading">Tenants</p>
                            <Link to="/tenants">Tenant information</Link>
                            {site.portal_url && <a href={site.portal_url} target="_blank" rel="noreferrer">Tenant portal <span aria-hidden="true">&#8599;</span></a>}
                            <Link to="/tenants#repairs">Ask for a repair</Link>
                            <Link to="/tenants#utilities">Utilities</Link>
                        </div>
                        <div>
                            <p className="footer-heading">Contact</p>
                            <a className="footer-phone" href={telLink(site.phone)}>{site.phone}</a>
                            <a href={"mailto:" + site.email}>{site.email}</a>
                            <p className="footer-address">{site.address_1}<br />{site.address_2}</p>
                            {site.facebook && <a href={site.facebook} target="_blank" rel="noreferrer">Facebook <span aria-hidden="true">&#8599;</span></a>}
                            {site.instagram && <a href={site.instagram} target="_blank" rel="noreferrer">Instagram <span aria-hidden="true">&#8599;</span></a>}
                        </div>
                    </nav>
                </div>

                <div className="footer-bottom">
                    <div className="footer-fair">
                        <EqualHousing />
                        <p className="footer-copy">© {new Date().getFullYear()} {site.legalName}. Equal Housing Opportunity.</p>
                    </div>
                    <ThemeToggle />
                    <Link className="footer-privacy" to="/legal">Legal and privacy</Link>
                    {/* quiet, so it's there for staff without standing out */}
                    <Link className="footer-admin" to="/admin"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="2.5" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3" fill="none" stroke="currentColor" strokeWidth="2.2" /></svg>Admin</Link>
                </div>
            </div>
            <FieldRows colors="day" move={drive} />
        </footer>
    );
};

export default Footer;
