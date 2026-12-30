import "./FieldRows.css";
import { useEffect, useId, useRef } from "react";
import { useInView } from "framer-motion";
import { GROUND, VIEW, edgeAt, rowPath } from "./rows";
import { useStill } from "./motion";

// The brand's field rows, drawn live. They open up one at a time, like a field being plowed, the first
// time they come into view. With "move" they also slide past as you scroll, the way rows do from a car window.
//   colors  "night" (black and tan), "tan", or "day" (tan, turning black and tan in dark mode). Set in FieldRows.css
//   move    a framer-motion value: how many rows the field has moved by. Leave it out to hold still.
//   delay   seconds before the first row opens
// At rest, and with Reduce Motion, it's exactly the brand's Low Strip artwork.
const ROWS = [-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7];

const FieldRows = (props) => {
    const still = useStill();
    const area = useRef(null);
    const paths = useRef([]);
    const opened = useRef(still ? 1 : 0);
    const seen = useInView(area, { once: true, amount: 0.3 });
    const clip = useId().replace(/[^a-zA-Z0-9]/g, "");
    const { move, delay } = props;

    // drawn straight onto the shapes (not through React) so it stays smooth on phones
    useEffect(() => {
        const draw = () => {
            const moved = still || !move ? 0 : move.get();
            // rows repeat every 4 places (two colors, with ground between), so the same few shapes are reused
            const shift = ((moved % 4) + 4) % 4;
            ROWS.forEach((row, index) => {
                const path = paths.current[index];
                if (!path) return;
                const place = row * 2 + 1 + shift;
                const left = edgeAt(place);
                const right = edgeAt(place + 1);
                // each row opens a moment after the one before it
                const turn = Math.min(1, Math.max(0, opened.current * 1.9 - Math.max(0, place) * 0.085));
                const open = 1 - Math.pow(1 - turn, 3);
                path.setAttribute("d", open <= 0.001 ? "" : rowPath(left, left + (right - left) * open));
            });
        };
        if (still) opened.current = 1;
        draw();
        const stop = move && !still ? move.on("change", draw) : null;
        let frame = 0;
        if (seen && opened.current < 1 && !still) {
            const start = performance.now() + (delay || 0) * 1000;
            const step = (now) => {
                opened.current = Math.min(1, Math.max(0, (now - start) / 1700));
                draw();
                if (opened.current < 1) frame = requestAnimationFrame(step);
            };
            frame = requestAnimationFrame(step);
        }
        return () => {
            cancelAnimationFrame(frame);
            if (stop) stop();
        };
    }, [still, seen, move, delay]);

    return (
        <svg ref={area} className={"field-rows rows-" + (props.colors || "day") + (props.className ? " " + props.className : "")} viewBox={"0 0 " + VIEW.width + " " + VIEW.height} preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
            <defs><clipPath id={clip}><path d={GROUND} /></clipPath></defs>
            <path d={GROUND} className="rows-ground" />
            <g clipPath={"url(#" + clip + ")"}>
                {ROWS.map((row, index) => (
                    <path key={row} ref={(element) => { paths.current[index] = element; }} className={row % 2 == 0 ? "rows-a" : "rows-b"} />
                ))}
            </g>
        </svg>
    );
};

export default FieldRows;
