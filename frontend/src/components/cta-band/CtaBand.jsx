import "./CtaBand.css";
import Reveal from "../motion/Reveal";
import { useSite, telLink } from "../../site";

// The closing band near the bottom of a page, on black: one line, the phone number as big as it will go
// (the brand's rule is that it's easy to find), and any buttons passed in as children.
const CtaBand = (props) => {
    const site = useSite();
    return (
        <section className="cta-band">
            <div className="inner">
                <Reveal>
                    <h2>{props.title}</h2>
                    {props.text && <p className="lead">{props.text}</p>}
                </Reveal>
                <Reveal delay={0.1}><a className="cta-band-phone" href={telLink(site.phone)}>{site.phone}</a></Reveal>
                {props.children && <Reveal className="button-row" delay={0.18}>{props.children}</Reveal>}
            </div>
        </section>
    );
};

export default CtaBand;
