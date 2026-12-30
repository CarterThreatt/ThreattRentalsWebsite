import "./Logo.css";
import { Link } from "react-router-dom";
import images from "../../images";

// The brand's horizontal logo. The bar behind it is always black, so it's always the light one.
const Logo = () => {
    return (
        <Link to="/" className="logo">
            <img src={images.logoWhite} alt="Threatt Rentals" width="167" height="44" />
        </Link>
    );
};

export default Logo;
