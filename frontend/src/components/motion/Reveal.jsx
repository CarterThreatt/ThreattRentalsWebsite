import { motion } from "framer-motion";
import { useStill, ease } from "./motion";

// Rises into place the first time it scrolls into view.
//   y      how far below it starts (px), default 28
//   delay  seconds to wait, for a row of things that come in one after another
//   as     the tag (div by default)
const Reveal = (props) => {
    const still = useStill();
    const Tag = props.as || "div";
    if (still) {
        return <Tag className={props.className} style={props.style}>{props.children}</Tag>;
    }
    const Moving = motion[Tag] || motion.div;
    return (
        <Moving
            className={props.className}
            style={props.style}
            initial={{ opacity: 0, y: props.y == null ? 28 : props.y }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: props.amount || 0.25 }}
            transition={{ duration: 0.9, ease: ease, delay: props.delay || 0 }}>
            {props.children}
        </Moving>
    );
};

export default Reveal;
