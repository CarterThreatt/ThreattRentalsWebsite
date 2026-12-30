import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import Button from "../../components/button/Button";
import ButtonLink from "../../components/button/ButtonLink";
import Editable from "../../components/editable/Editable";
import Reveal from "../../components/motion/Reveal";
import { useStill, ease } from "../../components/motion/motion";
import { useSite } from "../../site";
import images from "../../images";

const points = [
    "Pay by bank account or card, or set up autopay",
    "Send a repair request with photos, and see when we’re coming",
    "Keep every message, receipt and statement in one place"
];

// For the people who already live in one of our homes: what the tenant portal does, beside a phone that
// pays the rent as it scrolls up the screen. The phone is a drawing, not a real account.
const PortalBand = () => {
    const still = useStill();
    const site = useSite();
    const area = useRef(null);
    const [paid, setPaid] = useState(false);
    const { scrollYProgress } = useScroll({ target: area, offset: ["start end", "end start"] });
    const y = useTransform(scrollYProgress, [0, 1], [110, -110]);
    const turn = useTransform(scrollYProgress, [0, 0.5], [7, -2]);
    useMotionValueEvent(scrollYProgress, "change", (value) => {
        if ((value > 0.46) != paid) setPaid(value > 0.46);
    });

    return (
        <section className="home-portal" ref={area}>
            <div className="inner home-portal-grid">
                <div>
                    <Reveal><Editable k="home.portal-title" as="h2">Already live with us?</Editable></Reveal>
                    <Reveal delay={0.08}><Editable k="home.portal-text" as="p" className="lead">Rent, repairs and messages are all in your tenant portal, on your phone or a computer.</Editable></Reveal>
                    <ul className="home-portal-points">
                        {points.map((point, index) => (
                            <Reveal as="li" key={index} delay={0.12 + index * 0.08}><Editable k={"home.portal-point-" + (index + 1)}>{point}</Editable></Reveal>
                        ))}
                    </ul>
                    <Reveal delay={0.3}>
                        <div className="button-row">
                            {site.portal_url && <Button href={site.portal_url} text="Open the tenant portal" kind="white" />}
                            <ButtonLink to="/tenants" text="Tenant information" kind="light" />
                        </div>
                    </Reveal>
                </div>

                <motion.div className="home-phone" style={still ? { y: 0, rotate: 0 } : { y: y, rotate: turn }} aria-hidden="true">
                    <div className="home-phone-screen">
                        <div className="home-phone-top"><img src={images.iconTan} alt="" /><span>Your home</span></div>
                        <div className={paid ? "home-phone-rent is-paid" : "home-phone-rent"}>
                            <AnimatePresence mode="wait" initial={false}>
                                <motion.div key={paid ? "paid" : "due"} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -14 }} transition={{ duration: 0.32, ease: ease }}>
                                    <span>{paid ? "Rent for this month" : "Rent due on the 1st"}</span>
                                    <strong>{paid ? "Paid" : "$950"}</strong>
                                    <em>{paid ? "Receipt sent to your email" : "Pay rent"}</em>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                        <div className="home-phone-row"><b>Kitchen faucet</b><span>We’ll send someone Tuesday between 9 and noon.</span></div>
                        <div className="home-phone-row"><b>Autopay</b><span>On, from your bank account</span></div>
                        <div className="home-phone-row"><b>Your lease</b><span>Signed, saved as a PDF</span></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default PortalBand;
