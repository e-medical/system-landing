// src/hooks/useSplashScreen.ts
import { useState, useEffect } from 'react';

function useSplashScreen(duration: number = 2000): boolean {
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), duration);
        return () => clearTimeout(timer);
    }, [duration]);

    return loading;
}

export default useSplashScreen;
