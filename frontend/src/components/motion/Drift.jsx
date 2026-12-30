import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useStill } from "./motion";

// Moves a little slower than the page as it scrolls past, so it seems to float (used for screenshots and phones).
//   distance  how far it drifts in px over the whole pass, default 80
//   grow      true to also go from 94% to full size as it comes up the screen
const Drift = (props) => {
    const still = useStill();
    const area = useRef(null);
    const distance = props.distance == null ? 80 : props.distance;
    const { scrollYProgress } = useScroll({ target: area, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [distance / 2, -distance / 2]);
    const scale = useTransform(scrollYProgress, [0, 0.4], [0.94, 1]);
    if (still) {
        return <div className={props.className}>{props.children}</div>;
    }
    return (
        <motion.div ref={area} className={props.className} style={props.grow ? { y, scale } : { y }}>
            {props.children}
        </motion.div>
    );
};

export default Drift;
