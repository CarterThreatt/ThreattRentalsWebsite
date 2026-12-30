// The Equal Housing Opportunity mark (a house with an equals sign), drawn in code so it
// takes the color of the words around it.
const EqualHousing = (props) => {
    return (
        <svg className={"equal-housing" + (props.className ? " " + props.className : "")} viewBox="0 0 48 48" role="img" aria-label="Equal Housing Opportunity">
            <path d="M24 4 3 20v5h4v19h34V25h4v-5zm13 36H11V22.6L24 12.3l13 10.3z" fill="currentColor" />
            <rect x="16" y="24" width="16" height="3.6" fill="currentColor" />
            <rect x="16" y="31" width="16" height="3.6" fill="currentColor" />
        </svg>
    );
};

export default EqualHousing;
