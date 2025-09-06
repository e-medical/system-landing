// hooks/useNavBar.ts
import { useState, useRef, useEffect } from "react";

type Pos = { left: number; width: number };

export const useNavBar = (navLinks: string[]) => {
    const [active, setActive] = useState<string>("HOME");
    const containerRef = useRef<HTMLDivElement>(null);
    const [positions, setPositions] = useState<{ [key: string]: Pos }>({});
    const [isReady, setIsReady] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const measurePositions = () => {
        if (!containerRef.current) return;

        requestAnimationFrame(() => {
            const newPositions: { [key: string]: Pos } = {};
            navLinks.forEach((link) => {
                const button = containerRef.current!.querySelector(
                    `[data-link="${link}"]`
                ) as HTMLButtonElement | null;
                if (button) {
                    newPositions[link] = {
                        left: button.offsetLeft,
                        width: button.offsetWidth,
                    };
                }
            });

            setPositions(newPositions);
            setIsReady(true);
        });
    };

    useEffect(() => {
        measurePositions();
        window.addEventListener("resize", measurePositions);
        return () => window.removeEventListener("resize", measurePositions);
    }, []);

    useEffect(() => {
        measurePositions();
    }, [active]);

    return {
        active,
        setActive,
        containerRef,
        positions,
        isReady,
        drawerOpen,
        setDrawerOpen,
    };
};
