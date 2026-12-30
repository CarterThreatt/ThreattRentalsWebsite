import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { useContent } from "../editable/content";

// The site's motion, in one place.
// Everything moves only in answer to scrolling, and everything holds still when:
//   - the visitor has Reduce Motion turned on (their phone or computer's setting)
//   - an admin is using "Edit this page" (so words never move while being typed)
//   - the page is being built ahead of time for Google (scripts/prerender.js), so the saved copy shows every word
export const useStill = () => {
    const reduced = useReducedMotion();
    const { editing } = useContent();
    const building = typeof navigator != "undefined" && navigator.webdriver;
    return Boolean(reduced || editing || building);
};

// the one curve every entrance uses: quick to start, slow to settle
export const ease = [0.22, 1, 0.36, 1];

// true on screens narrower than the given width (phones and small tablets), kept up to date as the window changes
export const useNarrow = (width) => {
    const query = "(max-width: " + (width || 980) + "px)";
    const [narrow, setNarrow] = useState(() => typeof window != "undefined" && window.matchMedia(query).matches);
    useEffect(() => {
        const list = window.matchMedia(query);
        list.onchange = () => setNarrow(list.matches);
        setNarrow(list.matches);
        return () => { list.onchange = null; };
    }, [query]);
    return narrow;
};
