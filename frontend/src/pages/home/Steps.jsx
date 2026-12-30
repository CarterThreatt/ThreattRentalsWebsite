import { useRef, useState } from "react";
import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import Editable from "../../components/editable/Editable";
import ButtonLink from "../../components/button/ButtonLink";
import Reveal from "../../components/motion/Reveal";
import { useStill } from "../../components/motion/motion";
import { useDrive } from "../../components/motion/useDrive";
import House from "./House";

// renting from us, in order (the How to apply page has the details)
const steps = [
    { title: "Apply for free.", text: "Tell us who’s moving in and show us proof of income. There’s no fee to apply, and it comes before any showing." },
    { title: "Come see it.", text: "Once we’ve read your application, we’ll set a time for you to walk through the home." },
    { title: "Credit and background check.", text: "Still want it? A $40 fee covers the check. We don’t ask for it until you’ve seen the home." },
    { title: "Sign and get your keys.", text: "Sign the lease online and pay your deposit, and the home is yours to move into." }
];

// The house stays put while the steps scroll past it, and it's built a little more with each one.
const Steps = () => {
    const still = useStill();
    const list = useRef(null);
    const drive = useDrive(0.8);
    const [active, setActive] = useState(0);
    const { scrollYProgress } = useScroll({ target: list, offset: ["start 62%", "end 62%"] });
    const progress = useSpring(scrollYProgress, { stiffness: 110, damping: 28, mass: 0.5 });
    useMotionValueEvent(scrollYProgress, "change", (value) => {
        const next = Math.min(steps.length - 1, Math.max(0, Math.floor(value * steps.length)));
        if (next != active) setActive(next);
    });

    return (
        <section className={still ? "home-steps home-steps-still" : "home-steps"}>
            <div className="inner">
                <Reveal><Editable k="home.steps-title" as="h2">From application to keys.</Editable></Reveal>
                <div className="home-steps-grid">
                    <div className="home-steps-stage"><House progress={progress} drive={drive} /></div>
                    <ol className="home-steps-list" ref={list}>
                        {steps.map((step, index) => (
                            <li key={index} className={index == active ? "on" : ""}>
                                <Editable k={"home.step-" + (index + 1) + "-title"} as="h3">{step.title}</Editable>
                                <Editable k={"home.step-" + (index + 1) + "-text"} as="p">{step.text}</Editable>
                            </li>
                        ))}
                    </ol>
                </div>
                <div className="button-row home-steps-more"><ButtonLink to="/apply" text="What you’ll need to apply" /></div>
            </div>
        </section>
    );
};

export default Steps;
