import { cubicBezier } from "framer-motion";

/** The site's one curve: quick to respond, soft to settle. */
export const easeOutQuart = cubicBezier(0.25, 1, 0.5, 1);
