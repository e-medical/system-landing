import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export function useScrollDirectionAndInView(amount = 0.3) {
    const ref = useRef(null);
    const isInView = useInView(ref, { amount });
    const [lastScrollY, setLastScrollY] = useState(0);
    const [scrollDirection, setScrollDirection] = useState<"up" | "down">("down");

    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;
            setScrollDirection(currentScrollY > lastScrollY ? "down" : "up");
            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, [lastScrollY]);

    return { ref, isInView, scrollDirection };
}
