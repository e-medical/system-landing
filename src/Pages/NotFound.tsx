import Logo from "../../public/assets/logo.webp";
import notfound from "../../public/assets/notfound.png";
import {Link, useLocation} from 'react-router-dom';
import { motion } from "framer-motion";

function NotFound() {

    const location = useLocation();

    return (
        <>
            <div className="w-dvw h-dvh flex flex-col lg:flex-row">

                <div className="w-full lg:w-[50%] h-full flex flex-col items-center justify-center text-center lg:text-left lg:items-start lg:justify-center px-6 sm:px-12 md:px-20 lg:px-28 xl:px-40">
                    <div className="flex items-center justify-center lg:justify-start w-full mb-4">
                        <img src={Logo} alt="logo" className="w-[90px] sm:w-[110px] lg:w-[120px]" />
                    </div>

                    <div className="mb-3 w-full">
                        <div className="text-[14px] lg:text-[13px] xl:text-[14px]">
                            <span className="font-bold font-poppins">404. </span>
                            <span className="font-light font-poppins">That’s an error.</span>
                        </div>
                    </div>

                    <div className="mb-5 w-full">
                        <div className="text-[14px] lg:text-[12px] lg:whitespace-nowrap xl:text-[16px] leading-relaxed">
                            <span className="font-light font-poppins">
                                The Request URL <span className="text-primary">{location.pathname}</span> was not found on this website.
                            </span>
                        </div>
                    </div>

                    <div className="w-full">
                        <button className="text-[13px] font-poppins rounded-none shadow-none bg-primary text-white px-6 sm:px-8 py-2 sm:py-3 hover:bg-secondary">
                            <Link to="/"> Back to Home</Link>
                        </button>
                    </div>
                </div>
                <div className="hidden lg:flex w-[50%] h-full items-center justify-center">
                    <motion.img
                        src={notfound}
                        alt="not found"
                        className="w-[320px] md:w-[380px] xl:w-[440px] h-auto"
                        animate={{ y: [0, -20, 0] }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            repeatType: "loop",
                             ease: "easeInOut",
                        }}
                    />
                </div>
            </div>
        </>
    );
}

export default NotFound;
