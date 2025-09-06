
import { useRef } from "react";
import { useInView } from "framer-motion";

export function useScrollFade() {
    const ref = useRef<HTMLElement | null>(null);
    const inView = useInView(ref, { amount: 0.2 });
    return { ref, inView };
}
