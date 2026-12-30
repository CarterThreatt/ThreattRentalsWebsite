import { useScroll, useSpring, useTransform } from "framer-motion";

// How far the field has moved for FieldRows: about one row for every 220 px scrolled, with a soft follow-through.
export const useDrive = (speed) => {
    const { scrollY } = useScroll();
    const place = useTransform(scrollY, (value) => (value / 220) * (speed || 1));
    return useSpring(place, { stiffness: 90, damping: 26, mass: 0.6 });
};
