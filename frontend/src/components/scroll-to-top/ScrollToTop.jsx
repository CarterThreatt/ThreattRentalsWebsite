import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Going to a new page starts at the top of it instead of where the last page was scrolled to.
// An address with a # (like /tenants#repairs) goes to that part of the page.
const ScrollToTop = () => {
    const location = useLocation();

    useEffect(() => {
        const part = location.hash ? document.getElementById(location.hash.slice(1)) : null;
        if (part) {
            part.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
            window.scrollTo(0, 0);
        }
    }, [location.pathname, location.hash]);

    return null;
};

export default ScrollToTop;
