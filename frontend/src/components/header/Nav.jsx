import "./Nav.css";
import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import NavItem from "./NavItem";
import NavToggle from "./NavToggle";
import NavDropdown from "./NavDropdown";
import { useSite, telLink } from "../../site";

// Each link points to a route set up in index.js. A link with "links" is a drop down menu.
// A link with href (instead of to) opens another website in a new tab.
const linksFor = (site) => [
    { title: "Homes", to: "/listings" },
    { title: "How to apply", to: "/apply" },
    {
        title: "Tenants",
        links: [
            { title: "Tenant information", to: "/tenants", text: "Rent, repairs, utilities and setting up your portal" },
            ...(site.portal_url ? [{ title: "Tenant portal", href: site.portal_url, text: "Sign in to pay rent or ask for a repair" }] : [])
        ]
    },
    { title: "About", to: "/about" },
    { title: "Contact", to: "/contact" }
];

const Nav = () => {
    const site = useSite();
    const links = linksFor(site);
    const [menuOpen, setMenuOpen] = React.useState(false);
    const location = useLocation();

    // keeps the page from scrolling behind the open menu on phones
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    // going to any new page closes the menu, even from a link outside the menu
    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    const toggleMenu = () => {
        setMenuOpen(!menuOpen);
    };

    // picking a page closes the menu again
    const closeMenu = () => {
        setMenuOpen(false);
    };

    return (
        <nav className="nav">
            <a className="nav-call" href={telLink(site.phone)} aria-label={"Call " + site.phone}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.2.2 2.4.6 3.6.1.4 0 .8-.2 1z" /></svg>
            </a>
            <NavToggle open={menuOpen} onToggle={toggleMenu} />
            <ul className={menuOpen ? "nav-list show" : "nav-list"}>
                {links.map((link) => link.links ? (
                    <NavDropdown
                        key={link.title}
                        title={link.title}
                        links={link.links}
                        onClick={closeMenu} />
                ) : (
                    <NavItem
                        key={link.title}
                        title={link.title}
                        to={link.to}
                        onClick={closeMenu} />
                ))}
                <li className="nav-item nav-phone">
                    <a href={telLink(site.phone)}>{site.phone}</a>
                </li>
                <li className="nav-item nav-give">
                    <Link to="/listings" className="nav-give-link" onClick={closeMenu}>See homes</Link>
                </li>
            </ul>
        </nav>
    );
};

export default Nav;
