import About from "../../public/assets/about.png";

function AboutUs() {
    return (
        <section className="relative overflow-hidden  px-4 sm:px-6 md:px-10 lg:px-20 xl:px-32 2xl:px-48 mb-8">
            <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 xl:gap-20">
                {/* Image Section */}
                <div className="w-full lg:w-1/2 flex justify-center">
                    <img
                        src={About}
                        alt="About"
                        className="w-full xl:w-[250px h-auto max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl xl:width-[30px] mb-[20px] "
                    />
                </div>

                {/* Text Section */}
                <div className="w-full  lg:w-1/2 flex flex-col gap-3">
                    <div className="text-[13px] sm:text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] font-poppins font-medium text-primary  ">
                        ABOUT US
                    </div>
                    <h2 className="   text-[30px]   md:text-4xl lg:text-4xl xl:text-4xl font-poppins font-medium leading-tight  mb-4">
                        Empowering Healthcare

                        Management in Sri Lanka
                    </h2>
                    <p className="text-gray-400 pr-2 text-justify font-poppins text-[12px] md:text-[15px] lg:text-[14px] mb-10">
                        eMedi.lk is transforming how small clinics operate in Sri Lanka by replacing outdated traditional systems with advanced digital solutions.
                        While traditional methods rely on handwritten prescriptions, manual appointment logs, and paper-based patient records that are prone to
                        errors and inefficiency, eMedi.lk streamlines these processes through a secure, user-friendly platform. With features like digital
                        prescriptions, instant access to patient histories, and automated appointment management, eMedi.lk eliminates issues like illegible
                        handwriting, misplaced records, and administrative burdens. Unlike the traditional system, where managing patient care can be slow and
                        disorganized, eMedi.lk ensures accuracy, efficiency, and improved patient experiences.
                    </p>
                </div>
            </div>
        </section>
    );
}

export default AboutUs;
