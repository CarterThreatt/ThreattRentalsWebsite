import "./About.css";
import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import PageHero from "../../components/page-hero/PageHero";
import SectionHeading from "../../components/section-heading/SectionHeading";
import CtaBand from "../../components/cta-band/CtaBand";
import ButtonLink from "../../components/button/ButtonLink";
import PersonCard from "../../components/person-card/PersonCard";
import PersonDialog from "../../components/person-card/PersonDialog";
import Editable from "../../components/editable/Editable";
import { useSaved } from "../../components/editable/content";
import { useStill } from "../../components/motion/motion";
import Reveal from "../../components/motion/Reveal";
import Drift from "../../components/motion/Drift";
import SmartImage from "../../components/smart-image/SmartImage";
import images from "../../images";
import { loadList, imageUrl } from "../../api";

const Word = (props) => {
    const opacity = useTransform(props.progress, props.range, [0.16, 1]);
    return <motion.span style={{ opacity }}>{props.children} </motion.span>;
};

// One long sentence whose words come up one by one as you scroll. While editing, or with Reduce Motion,
// it's a plain paragraph.
const Statement = (props) => {
    const still = useStill();
    const { text } = useSaved();
    const area = useRef(null);
    const { scrollYProgress } = useScroll({ target: area, offset: ["start 85%", "end 45%"] });
    if (still) {
        return <Editable k={props.k} as="p" className="about-statement">{props.children}</Editable>;
    }
    const words = text(props.k, props.children).split(/\s+/);
    return (
        <p className="about-statement" ref={area}>
            {words.map((word, index) => <Word key={index} progress={scrollYProgress} range={[index / words.length, Math.min(1, (index + 4) / words.length)]}>{word}</Word>)}
        </p>
    );
};

// what to expect from us: [key, title, text]
const values = [
    ["own", "We own what we rent", "These are our homes, so keeping them in good shape matters to us as much as it does to you."],
    ["plain", "We say it plainly", "What we need, by when, and what it costs. You’ll know before you sign, and there’s a record of it after."],
    ["stay", "We rent for the long term", "No weekend stays. We’re looking for people who want to settle in, and we’d like you to stay."]
];

const About = () => {
    // the people come from the admin page's Our Team tab, in the order set there
    const [people, setPeople] = useState([]);
    // the person whose bio is open, null when none is open
    const [selected, setSelected] = useState(null);

    useEffect(() => {
        loadList("/api/people", setPeople, () => {}, () => {});
    }, []);

    return (
        <main id="about" className="page">
            <PageHero
                title={<Editable k="about.title">A family company, on family land.</Editable>}
                intro={<Editable k="about.intro">Threatt Rentals owns and looks after rental homes in Chesterfield County, South Carolina.</Editable>} />

            <section className="content-section">
                <div className="inner">
                    <Statement k="about.statement">Our logo is a house on a plowed field, because that’s where we come from. Our homes sit next to land our family farms, and we look after both the same way: every season, for the long run.</Statement>
                </div>
            </section>

            <section className="about-photo">
                <Drift distance={120} className="about-photo-move">
                    <SmartImage src={images.farmland} editKey="about.photo" alt="Farmland, woods and a pond in Chesterfield County, South Carolina, from above" />
                </Drift>
            </section>

            <section className="content-section content-section-alt">
                <div className="inner">
                    <SectionHeading title={<Editable k="about.values-title">What you can expect</Editable>} />
                    <div className="grid-3">
                        {values.map(([key, title, text], index) => (
                            <Reveal key={key} className="info-card" delay={index * 0.08}>
                                <Editable k={"about.value-" + key + "-title"} as="h3">{title}</Editable>
                                <Editable k={"about.value-" + key} as="p">{text}</Editable>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {people.length > 0 && (
                <section className="content-section">
                    <div className="inner about-people">
                        <SectionHeading title={<Editable k="about.team-title">Who you’ll talk to</Editable>} />
                        <div className="about-people-list">
                            {people.map((person, index) => (
                                <Reveal key={person._id} delay={(index % 3) * 0.08}>
                                    <PersonCard img={imageUrl(person.img_url)} name={person.name} title={person.title} onOpen={() => setSelected(person)} />
                                </Reveal>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {selected && <PersonDialog eyebrow={selected.title || "Threatt Rentals"} person={selected} closeDialog={() => setSelected(null)} />}

            <CtaBand title={<Editable k="about.cta-title">Come see a home, or just call.</Editable>}>
                <ButtonLink to="/listings" text="See homes" kind="white" />
                <ButtonLink to="/contact" text="Send a message" kind="light" />
            </CtaBand>
        </main>
    );
};

export default About;
