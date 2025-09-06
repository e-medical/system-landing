import { motion } from "framer-motion";
import { useRef, useEffect } from "react";
import Banner from "../../public/assets/banner.png";
import VideoModal from "./VideoModal";
import { useVideoModal } from "../Hooks/useVideoModal.ts";
import { Link } from "react-router-dom";

function ProductBanner() {
    const playButtonRef = useRef<HTMLDivElement>(null);
    const { isOpen, openModal, closeModal } = useVideoModal();

    useEffect(() => {
        const btn = playButtonRef.current;
        if (btn) btn.addEventListener("click", openModal);
        return () => {
            if (btn) btn.removeEventListener("click", openModal);
        };
    }, [openModal]);

    return (
        <>
            <motion.section
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="bg-gradient-to-r overflow-hidden from-teal-900 to-primary text-white px-6 py-16 md:px-12 lg:px-24 xl:px-32 2xl:px-48"
            >
                <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row items-center justify-between gap-12">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                        className="flex-1 text-center lg:text-left"
                    >
                        <p className="text-[13px] sm:text-[14px] lg:text-[18px] md:text-[16px] xl:text-[20px] font-poppins font-medium text-teal-300 mb-2">
                            FREE TRIAL
                        </p>
                        <h1 className="text-3xl font-poppins sm:text-4xl md:text-4xl font-medium leading-tight mb-4">
                            Empowering Healthcare <br className="hidden sm:block" /> Management in Sri Lanka
                        </h1>
                        <p className="text-gray-300 font-poppins font-normal text-[14px] mb-6">
                            Experience the future of clinic management today. Sign up for a free trial and
                            discover how eMedi.lk can benefit your practice.
                        </p>
                        <button className="bg-teal-400 text-[16px] text-white font-poppins px-6 py-2 rounded-full hover:bg-teal-500 transition">
                            <Link to="/home/process/emedilk/pricing&plans">Get Start</Link>
                        </button>
                    </motion.div>


                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="flex-1 flex items-center justify-center relative w-full max-w-xl"
                    >
                        <div className="relative w-full">
                            <img
                                src={Banner}
                                alt="Healthcare Dashboard"
                                className="w-full relative left-[22px] md:left-[95px] lg:left-[94px] xl:left-32"
                            />

                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 overflow-hidden">
                                {[1, 0.3, 0.1].map((opacity, index) => (
                                    <motion.div
                                        key={index}
                                        initial={{ scale: 1, opacity }}
                                        animate={{ scale: 2.6, opacity: 0 }}
                                        transition={{
                                            duration: 2.5,
                                            repeat: Infinity,
                                            repeatDelay: 1,
                                            delay: index * 0.6,
                                            ease: "easeInOut",
                                        }}
                                        className="absolute w-[50px] md:w-16 md:h-16 xl:w-20 h-[50px] xl:h-20 bg-teal-400 rounded-full"
                                    />
                                ))}

                                <div
                                    ref={playButtonRef}
                                    className="w-[50px] md:w-16 md:h-16 xl:w-20 h-[50px] xl:h-20 bg-teal-500 rounded-full flex items-center justify-center z-20 cursor-pointer pointer-events-auto"
                                >
                                    <svg
                                        className="w-6 md:w-8 md:h-8 xl:w-10 xl:h-10 h-6 text-white"
                                        fill="currentColor"
                                        viewBox="0 0 20 20"
                                    >
                                        <path d="M6 4l10 6-10 6V4z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </motion.section>


            <VideoModal
                isOpen={isOpen}
                onClose={closeModal}
                videoId="dQw4w9WgXcQ" // Replace with your YouTube video ID
            />
        </>
    );
}

export default ProductBanner;
