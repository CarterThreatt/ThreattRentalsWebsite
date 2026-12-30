import "./PageHero.css";
import Reveal from "../motion/Reveal";
import FieldRows from "../motion/FieldRows";
import { useDrive } from "../motion/useDrive";

// The title at the top of every page except the homepage: black on cream, lined up on the left, with the
// intro under it and any buttons passed in as children. The tan field rows run along the bottom.
const PageHero = (props) => {
    const drive = useDrive(0.6);
    return (
        <section className="page-hero">
            <div className="inner page-hero-text">
                <Reveal y={24}><h1>{props.title}</h1></Reveal>
                {props.intro && <Reveal y={24} delay={0.1}><p className="lead page-hero-intro">{props.intro}</p></Reveal>}
                {props.children && <Reveal y={24} delay={0.18}>{props.children}</Reveal>}
            </div>
            <FieldRows colors="day" move={drive} delay={0.15} />
        </section>
    );
};

export default PageHero;
