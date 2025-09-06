import { useEffect, useState, type RefObject } from 'react';

function useOnScreen(ref: RefObject<Element | null>, rootMargin = '0px') {
    const [isIntersecting, setIntersecting] = useState(false);

    useEffect(() => {
        const current = ref.current;
        if (!current) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIntersecting(entry.isIntersecting);
            },
            { rootMargin }
        );

        observer.observe(current);

        return () => {
            if (current) observer.unobserve(current);
        };
    }, [ref, rootMargin]);

    return isIntersecting;
}

export default useOnScreen;
