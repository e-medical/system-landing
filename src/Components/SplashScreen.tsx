// src/components/SplashScreen.tsx
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

function SplashScreen() {
    const [, setShowText] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setShowText(true), 300);
        return () => clearTimeout(timer);
    }, []);

    const dotVariants = {
        animate: {
            opacity: [0.2, 1, 0.2],
            transition: {
                repeat: Infinity,
                duration: 1,
                ease: 'easeInOut',
                staggerChildren: 0.2,
            },
        },
    };

    return (
        <div className="flex items-center justify-center h-screen bg-white">
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{
                    type: 'spring',
                    stiffness: 60,
                    damping: 12,
                    mass: 0.8,
                }}
                className="flex items-center font-poppins text-2xl font-md text-primary md:text-3xl"
            >
                Loading
                <motion.span
                    className="ml-2 flex space-x-1"
                    variants={dotVariants}
                    animate="animate"
                >
                    <motion.span className="dot">.</motion.span>
                    <motion.span className="dot">.</motion.span>
                    <motion.span className="dot">.</motion.span>
                </motion.span>
            </motion.div>
        </div>
    );
}

export default SplashScreen;
