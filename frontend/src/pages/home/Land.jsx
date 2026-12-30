import { useRef } from "react";
import { motion, useMotionTemplate, useScroll, useTransform } from "framer-motion";
import SmartImage from "../../components/smart-image/SmartImage";
import Editable from "../../components/editable/Editable";
import { useStill } from "../../components/motion/motion";
import images from "../../images";

// The land: a drone photo that starts as a framed picture and grows to fill the screen as it comes up,
// moving a little slower than the page. The words sit in the open sky, so nothing covers the photo.
const Land = () => {
    const still = useStill();
    const area = useRef(null);
    const { scrollYProgress: coming } = useScroll({ target: area, offset: ["start end", "start start"] });
    const { scrollYProgress: passing } = useScroll({ target: area, offset: ["start end", "end start"] });
    const top = useTransform(coming, [0.25, 0.95], [9, 0]);
    const side = useTransform(coming, [0.25, 0.95], [11, 0]);
    const corner = useTransform(coming, [0.25, 0.95], [28, 0]);
    const frame = useMotionTemplate`inset(${top}% ${side}% ${top}% ${side}% round ${corner}px)`;
    const y = useTransform(passing, [0, 1], ["-7%", "7%"]);
    // the words come in once the photo has grown around them
    const words = useTransform(coming, [0.76, 0.92], [0, 1]);
    const rise = useTransform(coming, [0.76, 0.98], [40, 0]);
    return (
        <section className="home-land" ref={area}>
            <motion.div className="home-land-frame" style={still ? { clipPath: "none" } : { clipPath: frame, WebkitClipPath: frame }}>
                <motion.div className="home-land-photo" style={still ? { y: "0%" } : { y }}>
                    <SmartImage src={images.farmland} editKey="home.land-photo" alt="Farmland, woods and a pond in Chesterfield County, South Carolina, from above" />
                </motion.div>
            </motion.div>
            <div className="inner home-land-copy">
                <motion.div style={still ? { opacity: 1, y: 0 } : { opacity: words, y: rise }}>
                    <Editable k="home.land-title" as="h2">This is Chesterfield County.</Editable>
                    <Editable k="home.land-text" as="p" className="lead">Fields, pines and quiet roads. It’s where our homes are, and where our family farms.</Editable>
                </motion.div>
            </div>
        </section>
    );
};

export default Land;
