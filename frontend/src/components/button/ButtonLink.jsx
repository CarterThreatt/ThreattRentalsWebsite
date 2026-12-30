import "./Button.css";
import { Link } from "react-router-dom";

// A button that goes to another page of this site.
// With href instead of to, it goes to another website (like the Rafter app) in the same tab.
const ButtonLink = (props) => {
    const className = "button button-" + (props.kind || "solid");
    if (props.href) {
        return <a className={className} href={props.href}>{props.text}</a>;
    }
    return <Link className={className} to={props.to}>{props.text}</Link>;
};

export default ButtonLink;
