import "./AnnouncementBars.css";
import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { loadList } from "../../api";
import { today } from "../../dates";

const icons = {
    House: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3 2 11h3v10h5v-6h4v6h5V11h3z" /></svg>,
    Key: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7.5 9.5a5.5 5.5 0 1 1 5.2 7.3H11v2.2H8.8v2.2H5.5v-3.3l5.3-5.3a5.4 5.4 0 0 1-3.3-3.1zm9-1.5a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4z" /></svg>,
    Snowflake: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13 12V2h-2v10zM12.7 6.1 15 3.3l-1.4-1.1-2.3 2.7zM12.7 4.9 10.4 2.2 9 3.3l2.3 2.8zM12.5 11.1 3.8 6.1l-1 1.8 8.7 5zM7.2 8.4 6 5.1l-1.7.6 1.2 3.4zM6.2 7.9l-3.5.6.3 1.8 3.5-.7zM11.5 11.1l-8.7 5 1 1.8 8.7-5zM6.5 14.4 3 13.7l-.3 1.8 3.5.6zM5.5 14.9l-1.2 3.4 1.7.6 1.2-3.3zM11 12v10h2V12zM11.3 17.9 9 20.7l1.4 1.1 2.3-2.7zM11.3 19.1l2.3 2.7 1.4-1.1-2.3-2.8zM11.5 12.9l8.7 5 1-1.8-8.7-5zM16.8 15.6l1.2 3.3 1.7-.6-1.2-3.4zM17.8 16.1l3.5-.6-.3-1.8-3.5.7zM12.5 12.9l8.7-5-1-1.8-8.7 5zM17.5 9.6l3.5.7.3-1.8-3.5-.6zM18.5 9.1l1.2-3.4-1.7-.6-1.2 3.3z" /></svg>,
    Sparkle: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2c.6 4.8 2.2 6.4 7 7-4.8.6-6.4 2.2-7 7-.6-4.8-2.2-6.4-7-7 4.8-.6 6.4-2.2 7-7z" /></svg>,
    Heart: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.7 1.3 5.3 3.2 1.6-1.9 3.1-3.2 5.3-3.2 3.7 0 5.8 3.9 4.3 7.3C19.5 16.4 12 21 12 21z" /></svg>,
    Star: <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2l2.9 6.3 6.9.8-5.1 4.7 1.4 6.8L12 17.2l-6.1 3.4 1.4-6.8L2.2 9.1l6.9-.8z" /></svg>,
    None: null
};

// the colors on the admin page's Announcements form -> their css (AnnouncementBars.css)
const themeClass = {
    Black: "bar-black",
    Cream: "bar-cream",
    "Soft tan": "bar-tan",
    Khaki: "bar-khaki",
    Burlap: "bar-burlap"
};

// The announcement strips under the menu (set on the admin page's Announcements tab).
// A strip shows while it is active and today is between its start and end dates.
const AnnouncementBars = () => {
    const [announcements, setAnnouncements] = useState([]);
    const location = useLocation();

    useEffect(() => {
        loadList("/api/announcements", setAnnouncements, () => {}, () => {});
    }, []);

    const now = today();
    const onHomepage = location.pathname == "/";
    const showing = announcements.filter((item) =>
        item.active &&
        (!item.start_date || item.start_date <= now) &&
        (!item.end_date || item.end_date >= now) &&
        (item.show_on == "Every page" || onHomepage)
    );

    if (showing.length == 0) {
        return null;
    }

    return (
        <div className="announcements">
            {showing.map((item) => {
                const icon = icons[item.icon] || null;
                const button = item.button_text && item.link_url && (
                    item.link_url.startsWith("/")
                        ? <Link className="bar-button" to={item.link_url}>{item.button_text}</Link>
                        : <a className="bar-button" href={item.link_url} target="_blank" rel="noreferrer">{item.button_text}</a>
                );
                return (
                    <div className={"bar " + (themeClass[item.theme] || "bar-black")} key={item._id} role="region" aria-label="Announcement">
                        <div className="bar-inner">
                            <p className="bar-title">{icon}<span>{item.title}</span></p>
                            {item.details && <p className="bar-details">{item.details}</p>}
                            {button}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

export default AnnouncementBars;
