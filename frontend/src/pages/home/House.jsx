import { motion, useTransform } from "framer-motion";
import FieldRows from "../../components/motion/FieldRows";
import { useStill } from "../../components/motion/motion";

// a line that draws itself between two points of the scroll (and is hidden before it starts, so no dot shows)
const useLine = (progress, from, to) => {
    const pathLength = useTransform(progress, [from, to], [0, 1]);
    const opacity = useTransform(pathLength, [0, 0.02], [0, 1]);
    return { pathLength, opacity };
};

// The picture beside "From application to keys", drawn in the same thick, rounded line as the logo.
// It follows how far you've scrolled through the steps (progress, 0 to 1): the application gets filled in,
// the house goes up and its door opens, the check comes back, and the lights come on with the keys.
const House = (props) => {
    const still = useStill();
    const p = props.progress;

    // when each line draws itself: from, to (parts of the whole scroll)
    const roof = useLine(p, 0.2, 0.4);
    const walls = useLine(p, 0.24, 0.44);
    const doorway = useLine(p, 0.34, 0.46);
    const windows = useLine(p, 0.44, 0.56);
    const lineOne = useLine(p, -0.12, 0.06);
    const lineTwo = useLine(p, 0, 0.11);
    const lineThree = useLine(p, 0.05, 0.17);
    const tick = useLine(p, 0.61, 0.7);
    // and when the other parts move
    const inside = useTransform(p, [0.34, 0.46], [0, 1]);
    const door = useTransform(p, [0.44, 0.54], [1, 0.26]);
    const sheetX = useTransform(p, [0.2, 0.33], [0, -190]);
    const sheetTurn = useTransform(p, [0.2, 0.33], [-4, -16]);
    const sheetFade = useTransform(p, [0.24, 0.33], [1, 0]);
    const badge = useTransform(p, [0.56, 0.64], [0, 1]);
    const lights = useTransform(p, [0.78, 0.88], [0, 1]);
    const keyDrop = useTransform(p, [0.8, 0.94], [-90, 0]);
    const keyTurn = useTransform(p, [0.8, 0.97], [70, 0]);
    const keyFade = useTransform(p, [0.8, 0.86], [0, 1]);

    // with Reduce Motion, or while editing, the finished house shows
    const draw = (line) => (still ? { pathLength: 1, opacity: 1 } : line);
    const on = (style) => (still ? { opacity: 1, scale: 1, y: 0, rotate: 0 } : style);

    return (
        <div className="house" aria-hidden="true">
            <svg className="house-drawing" viewBox="0 0 600 470">
                <g className="house-ghost">
                    <path d="M92 236 300 104 508 236" />
                    <path d="M144 262V452M456 262V452" />
                </g>
                {/* light through the windows and the open door */}
                <motion.g className="house-light" style={on({ opacity: lights })}>
                    <rect x="184" y="296" width="56" height="62" rx="8" />
                    <rect x="360" y="296" width="56" height="62" rx="8" />
                </motion.g>
                <motion.path className="house-inside" d="M264 452V346a36 36 0 0 1 72 0v106z" style={{ opacity: still ? 1 : inside }} />
                <motion.g className="house-door" style={still ? { scaleX: 0.26, originX: 0, opacity: 1 } : { scaleX: door, originX: 0, opacity: inside }}>
                    <path d="M264 452V346a36 36 0 0 1 72 0v106z" />
                </motion.g>
                <g className="house-lines">
                    <motion.path d="M92 236 300 104 508 236" style={draw(roof)} />
                    <motion.path d="M144 262V452M456 262V452" style={draw(walls)} />
                    <motion.path d="M264 452V346a36 36 0 0 1 72 0v106" style={draw(doorway)} />
                    <motion.path d="M184 304a8 8 0 0 1 8-8h40a8 8 0 0 1 8 8v46a8 8 0 0 1-8 8h-40a8 8 0 0 1-8-8z" style={draw(windows)} />
                    <motion.path d="M360 304a8 8 0 0 1 8-8h40a8 8 0 0 1 8 8v46a8 8 0 0 1-8 8h-40a8 8 0 0 1-8-8z" style={draw(windows)} />
                </g>
                {/* the check that comes back */}
                <motion.g className="house-badge" style={on({ scale: badge, opacity: badge })}>
                    <circle cx="484" cy="120" r="52" />
                    <motion.path d="M460 121l17 17 32-34" style={draw(tick)} />
                </motion.g>
                {/* the keys */}
                <motion.g className="house-key" style={on({ y: keyDrop, rotate: keyTurn, opacity: keyFade })}>
                    <circle cx="86" cy="330" r="27" />
                    <path d="M86 357v78M86 400h22M86 428h16" />
                </motion.g>
                {/* the application */}
                {!still && (
                    <motion.g className="house-sheet" style={{ x: sheetX, rotate: sheetTurn, opacity: sheetFade }}>
                        <rect x="196" y="96" width="208" height="276" rx="14" />
                        <motion.path d="M232 158h96" style={draw(lineOne)} />
                        <motion.path d="M232 212h136" style={draw(lineTwo)} />
                        <motion.path d="M232 254h136" style={draw(lineTwo)} />
                        <motion.path d="M232 312l18 18 34-38" style={draw(lineThree)} />
                    </motion.g>
                )}
            </svg>
            <FieldRows colors="tan" move={props.drive} />
        </div>
    );
};

export default House;
