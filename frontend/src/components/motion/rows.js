// The shape of the brand's field rows, worked out from the "Low Strip" artwork (Field Rows folder).
// Every row starts from one point on the right and curves down to the lower left. A row's edge is set
// by one number: how far left of that point it lands. EDGES are those numbers from the artwork itself,
// so with no movement the drawing matches the brand file exactly.
export const VIEW = { width: 2400, height: 320 };
const POINT = 2520;
const EDGES = [4800, 4527.4, 4195.2, 3835.8, 3457.8, 3065.1, 2660.4, 2245.4, 1821.4, 1389.3, 950, 504];

// the edge at any place in the field, including between two rows and past either end
export const edgeAt = (place) => {
    const last = EDGES.length - 1;
    if (place <= 0) return EDGES[0] - place * 230;
    if (place >= last) return EDGES[last] - (place - last) * 446;
    const index = Math.floor(place);
    // a smooth curve through the artwork's numbers, so rows glide instead of jerking from one to the next
    const at = (i) => (i < 0 ? EDGES[0] + 230 : i > last ? EDGES[last] - 446 : EDGES[i]);
    const [a, b, c, d] = [at(index - 1), at(index), at(index + 1), at(index + 2)];
    const t = place - index;
    return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
};

// one row, between two edges
export const rowPath = (left, right) => {
    const x = (distance, share) => (POINT - distance * share).toFixed(1);
    return "M2520 12.8C" + x(left, 0.42) + " 19.2 " + x(left, 0.64) + " 141.8 " + x(left, 1) + " 324L" +
        x(right, 1) + " 324C" + x(right, 0.64) + " 141.8 " + x(right, 0.42) + " 19.2 2520 12.8Z";
};

// the top of the field
export const GROUND = "M-5 325V203.3C432 80.4 1320 6.4 2520 12.8L2405 15.8V325Z";
