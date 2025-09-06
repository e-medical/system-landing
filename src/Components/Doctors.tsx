import React, { useEffect } from "react";
import { motion, useAnimation } from "framer-motion";
import DoctorImage from "../../public/assets/doctors.png";
import { useScrollDirectionAndInView } from "../Hooks/useScrollDirection.ts";

const DoctorSection: React.FC = () => {
    const controls = useAnimation();
    const { ref, isInView, scrollDirection } = useScrollDirectionAndInView(0.3);

    useEffect(() => {
        if (isInView && scrollDirection === "down") {
            controls.start({ opacity: 1, y: 0 });
        }
    }, [isInView, scrollDirection, controls]);

    return (
        <section
            ref={ref}
            className="relative overflow-hidden px-4 py-12 sm:px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48"
        >
            <motion.div
                animate={controls}
                initial={{ opacity: 0, y: 30 }}
                transition={{ duration: 0.8 }}
                className="max-w-[1600px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 xl:gap-20"
            >
                {/* Left - Image */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="w-full lg:w-1/2 flex justify-center relative"
                >
                    <div className="relative z-10">
                        {/* Top-left glow */}
                        <div className="absolute top-[-40px] left-[-40px] w-40 h-40 opacity-10s bg-primary/50 blur-3xl rounded-full z-0" />
                        <img
                            src={DoctorImage}
                            alt="Doctor Illustration"
                            className="w-full max-w-[90vw] sm:max-w-md md:max-w-lg lg:max-w-xl xl:max-w-2xl object-contain relative z-10"
                        />
                    </div>
                </motion.div>

                {/* Right - Text */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="w-full lg:w-1/2 text-center lg:text-left relative z-10"
                >
                    {/* Bottom-right glow */}
                    <div className="absolute bottom-[-40px] right-[-40px] w-40 h-40 bg-primary/50 blur-3xl rounded-full z-0" />
                    <p className="text-[13px] sm:text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] font-poppins font-medium text-primary mb-4">
                        DOCTORS
                    </p>
                    <h2 className="text-3xl sm:text-4xl md:text-4xl font-poppins font-medium leading-tight mb-8">
                        Custom Software For Your Specialty
                    </h2>
                    <p className="text-gray-400 font-poppins text-[14px] md:text-[15px] lg:text-[16px]">
                        Your specialty has unique workflows, and your healthcare software suite must work in tandem
                        with your custom practice need. Find your specialty below for a look at how our Electronic
                        Health Records, Practice Management, Medical Billing, and Electronic Prescribing solutions
                        can help elevate your practice.
                    </p>
                </motion.div>
            </motion.div>
        </section>
    );
};

export default DoctorSection;
