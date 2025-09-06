import NavBar from "./NavBar.tsx";
import Hospital from "../../public/assets/hospital.png";
import { motion } from "framer-motion";
// import { checkAuthAndRedirect } from "../utils/axiosInstance.ts";

function Hero() {

    const checkAuthAndRedirect = () => {
        window.location.href = import.meta.env.VITE_HMS_ADMIN_URL;
    };

    return (
        <>
            {/* Background Layer */}
            <div className="relative w-full   xl:h-full bg-gradient-to-l from-liner/25 to-transparent bg-lightgreen overflow-hidden mb-10">
                {/* Navbar */}
                <div className="absolute top-8 w-full z-20">
                    <NavBar />
                </div>

                {/* Content Wrapper */}
                <div className="relative max-w-[1600px] mx-auto flex flex-col-reverse lg:flex-row items-center justify-center px-6 sm:px-10 xl:px-20 pt-20 lg:pt-40 pb-10 gap-10">

                    {/* Left Side Content */}
                    <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start text-center lg:text-left justify-center space-y-6">
                        {/* Notification Tag */}
                        <div className="flex items-center gap-2 bg-glow/35 rounded-full px-4 py-1 backdrop-blur-md w-fit font-poppins text-white text-xs font-light shadow-sm">
                            <motion.span
                                className="w-2 h-2 bg-news rounded-full"
                                animate={{
                                    scale: [1, 1.6, 1],
                                    opacity: [1, 0.5, 1],
                                    boxShadow: [
                                        "0 0 0px rgba(0,255,0,0)",
                                        "0 0 10px rgba(0,255,0,0.6)",
                                        "0 0 0px rgba(0,255,0,0)",
                                    ],
                                }}
                                transition={{
                                    duration: 1.2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                            />
                            <span>Start Your 21-Day Free Trial Today</span>
                        </div>

                        {/* Headline */}
                        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-[35px] font-bold text-white xl:leading-[50px] md:leading-[55px] font-poppins">
                            Unified Healthcare Solution for<br />
                            Hospitals, Clinics, Providers<br />
                            & Patients
                        </h1>

                        {/* Description */}
                        <p className="text-[12px] sm:text-base xl:text-[15px] md:text-lg text-white font-medium max-w-xl leading-relaxed font-poppins">
                            Digitize your healthcare ecosystem with a secure, scalable platform that simplifies
                            scheduling, records, billing, and communication — designed for every step of the care
                            journey.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-wrap gap-4 pt-2 justify-center lg:justify-start">
                            <button
                                onClick={() => checkAuthAndRedirect()}
                                className="bg-secondary text-white hover:bg-lightgreen hover:text-secondary border border-transparent hover:border-secondary rounded-full px-6 py-2 text-sm sm:text-base font-poppins transition"
                            >
                                Access Console
                            </button>
                        </div>
                    </div>

                    {/* Right Side Image */}
                    <div className="w-full lg:w-1/2 flex justify-center items-center overflow-hidden">
                        <img
                            src={Hospital}
                            alt="Hospital Illustration"
                            className="h-auto sm:h-[280px] md:h-[350px] lg:h-[450px] xl:h-[550px] w-auto object-contain"
                        />
                    </div>
                </div>
            </div>
        </>
    );
}

export default Hero;
