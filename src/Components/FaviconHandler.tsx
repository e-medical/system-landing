import { useEffect } from 'react';

const FaviconHandler = () => {
    useEffect(() => {
        const favicon = document.getElementById('favicon') as HTMLLinkElement;

        const handleVisibilityChange = () => {
            if (document.hidden) {
                favicon.href = '/favicon-bw.ico';
            } else {
                favicon.href = '/favicon.ico';
            }
        };

        document.addEventListener('visibilitychange', handleVisibilityChange);

        return () => {
            document.removeEventListener('visibilitychange', handleVisibilityChange);
        };
    }, []);

    return null;
};

export default FaviconHandler;
