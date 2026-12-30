import "./PersonCard.css";
import SmartImage from "../smart-image/SmartImage";

// A photo tile for a team member. Clicking it opens their bio.
const PersonCard = (props) => {
    return (
        <button type="button" className="person-card" onClick={props.onOpen}>
            <span className="person-card-img">
                {props.img ? <SmartImage src={props.img} alt={props.name} loading="lazy" /> : <span className="person-card-initials">{initials(props.name)}</span>}
            </span>
            <span className="person-card-name">{props.name}</span>
            {props.title && <span className="person-card-title">{props.title}</span>}
        </button>
    );
};

// "Joe Horton" turns into "JH" for people without a photo
export const initials = (name) => {
    const words = name.replace("-", " ").split(" ");
    return (words[0][0] + words[words.length - 1][0]).toUpperCase();
};

export default PersonCard;
