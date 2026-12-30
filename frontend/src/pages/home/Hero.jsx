import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { animate, motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import Editable from "../../components/editable/Editable";
import FieldRows from "../../components/motion/FieldRows";
import Reveal from "../../components/motion/Reveal";
import { useStill, ease } from "../../components/motion/motion";
import { useDrive } from "../../components/motion/useDrive";
import { useSite, telLink } from "../../site";

// The welcome: before sunrise on the family's field, and then sunrise.
// The sun comes up behind the rows when the page opens. As you scroll it climbs and grows until it fills
// the sky, and the daytime words are inside it, so night turns to day without anything fading.
// With Reduce Motion (or while editing) it's two plain bands: night, then day.
const Hero = (props) => {
    const still = useStill();
    const site = useSite();
    const area = useRef(null);
    const drive = useDrive(1);
    const { scrollYProgress } = useScroll({ target: area, offset: ["start start", "end end"] });
    const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.5 });
    // 0 to 1 as the page opens: the sun coming up over the rows
    const rise = useMotionValue(still ? 1 : 0);

    useEffect(() => {
        if (still) {
            rise.set(1);
            return;
        }
        const moving = animate(rise, 1, { duration: 2, ease: ease, delay: 0.25 });
        return () => moving.stop();
    }, [still, rise]);

    // the sun's size and height, as a circle cut out of the daytime scene
    const radius = useTransform(progress, (value) => {
        const wide = window.innerWidth;
        const small = Math.max(58, Math.min(wide * 0.085, 124));
        const full = Math.hypot(wide, window.innerHeight) * 1.05;
        const grown = Math.min(1, Math.max(0, (value - 0.16) / 0.5));
        return small + (full - small) * grown * grown * grown;
    });
    const height = useTransform([progress, rise], ([scrolled, up]) => 92 - up * 19 - Math.min(1, scrolled / 0.5) * 34);
    const circle = useMotionTemplate`circle(${radius}px at 79% ${height}%)`;
    const sky = useTransform(progress, [0.2, 0.62], ["#cdb78f", "#f6f0e3"]);
    // the night rows sit in front of the sun. As it fills the sky, its light catches up and sweeps over the
    // field too: the same circle, measured from the top of the rows (their height is set in Home.css).
    const reach = useTransform([progress, radius], ([value, size]) => {
        const lit = Math.min(1, Math.max(0, (value - 0.36) / 0.24));
        return size * lit * (2 - lit);
    });
    const middle = useTransform(height, (value) => {
        const scene = Math.max(540, window.innerHeight - 72);
        const field = Math.max(window.innerWidth * 0.1334, Math.min(330, Math.max(120, window.innerHeight * 0.28)));
        return (scene * value) / 100 - (scene - field);
    });
    const light = useMotionTemplate`circle(${reach}px at 79% ${middle}px)`;
    const nightLift = useTransform(progress, [0, 0.6], [0, -70]);
    const dayLift = useTransform(progress, [0.3, 0.75], [70, 0]);
    // the daytime words wait until the sun is big enough to hold them
    const dayWords = useTransform(progress, [0.38, 0.48], [0, 1]);
    // only one set of buttons can be clicked at a time
    const nightClicks = useTransform(progress, (value) => (value < 0.45 ? "auto" : "none"));

    const open = props.openCount;
    const night = (
        <>
            <h1><Editable k="home.title">Homes for rent in Chesterfield County.</Editable></h1>
            <Editable k="home.intro" as="p" className="lead">Long-term homes in South Carolina, owned and looked after by a local family.</Editable>
            <div className="button-row">
                <Link className="button button-white" to="/listings">{open > 0 ? "See " + open + (open == 1 ? " open home" : " open homes") : "See homes"}</Link>
                <Link className="button button-light" to="/apply">How to apply</Link>
            </div>
            <p className="home-hero-call">or call <a href={telLink(site.phone)}>{site.phone}</a></p>
        </>
    );
    const day = (
        <>
            <h2><Editable k="home.day-title">The family that owns your home looks after it.</Editable></h2>
            <Editable k="home.day-text" as="p" className="lead">Threatt Rentals is a family company. Our homes sit in Chesterfield County, next to land the family farms. When you call, you’re talking to the people who own the house.</Editable>
            <div className="button-row"><Link className="button home-hero-about" to="/about">About us</Link></div>
        </>
    );

    if (still) {
        return (
            <>
                <section className="home-hero home-hero-still home-night">
                    <div className="home-hero-sun" aria-hidden="true" />
                    <div className="home-hero-copy inner">{night}</div>
                    <FieldRows colors="night" />
                </section>
                <section className="home-hero home-hero-still home-day">
                    <div className="home-hero-copy inner">{day}</div>
                </section>
            </>
        );
    }

    return (
        <section className="home-hero" ref={area}>
            <div className="home-hero-pin">
                <motion.div className="home-hero-scene home-night" style={{ pointerEvents: nightClicks }}>
                    <motion.div className="home-hero-copy inner" style={{ y: nightLift }}>
                        <Reveal y={36}>{night}</Reveal>
                    </motion.div>
                </motion.div>
                <motion.div className="home-hero-scene home-day" style={{ clipPath: circle, WebkitClipPath: circle, backgroundColor: sky }}>
                    <motion.div className="home-hero-copy inner" style={{ y: dayLift, opacity: dayWords }}>{day}</motion.div>
                </motion.div>
                <div className="home-hero-ground">
                    <FieldRows colors="night" move={drive} delay={0.1} />
                    <motion.div className="home-hero-light" style={{ clipPath: light, WebkitClipPath: light }}><FieldRows colors="tan" move={drive} /></motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
