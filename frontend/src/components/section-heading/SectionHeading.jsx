import "./SectionHeading.css";
import Reveal from "../motion/Reveal";

// A section's title, lined up on the left like the brand asks, with an optional line under it.
const SectionHeading = (props) => {
    return (
        <Reveal className="section-heading">
            <h2>{props.title}</h2>
            {props.intro && <p className="lead">{props.intro}</p>}
        </Reveal>
    );
};

export default SectionHeading;
