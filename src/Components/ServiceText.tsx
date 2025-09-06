// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { motion } from "framer-motion";
import { useScrollFade } from "../Hooks/useScrollFade.ts"; // adjust path as needed

function ServiceText() {
    const { ref: ref1, inView: inView1 } = useScrollFade();
    const { ref: ref2, inView: inView2 } = useScrollFade();
    const { ref: ref3, inView: inView3 } = useScrollFade();
    const { ref: ref4, inView: inView4 } = useScrollFade();

    const fadeVariant = (inView: boolean): {
        initial: { y: number; opacity: number };
        animate: { y: number; opacity: number };
        transition: { duration: number; ease: string }
    } => ({
        initial: { opacity: 0, y: 30 },
        animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
        transition: { duration: 0.6, ease: "easeOut" },
    });

    return (
        <div className="mb-20 ">
            <div className="flex items-center justify-center">
                <motion.h5
                    ref={ref1 as React.Ref<HTMLHeadingElement>}
                    variants={fadeVariant(inView1)}
                    initial="initial"
                    animate="animate"
                    className="text-[13px] sm:text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] font-poppins font-medium text-primary mb-4"
                >
                    OUR SERVICES
                </motion.h5>
            </div>
            <div className="flex flex-col items-center justify-center">
                <motion.h2
                    ref={ref2 as React.Ref<HTMLHeadingElement>}
                    variants={fadeVariant(inView2)}
                    initial="initial"
                    animate="animate"
                    className="text-3xl text-center sm:text-4xl md:text-4xl font-poppins font-medium leading-tight mb-6"
                >
                    Best Medical Services Make You <br/> Happy
                </motion.h2>
                <motion.span
                    ref={ref3 as React.Ref<HTMLSpanElement>}
                    variants={fadeVariant(inView3)}
                    initial="initial"
                    animate="animate"
                    className="text-[38px] font-poppins font-medium text-black">
                </motion.span>
            </div>
            <div className="flex items-center  justify-center sm:p-3 xl:p-0 md:p-0 lg:p-0 p-3 mt-3">
                <motion.p
                    ref={ref4 as React.Ref<HTMLParagraphElement>}
                    variants={fadeVariant(inView4)}
                    initial="initial"
                    animate="animate"
                    className="text-gray-400 text-justify sm:text-center lg:text-center md:text-center xl:text-center  font-poppins text-[14px] md:text-[15px] lg:text-[16px]"
                >
                    Your health is our priority, and your happiness is our goal. Expert care,
                    personalized service, and compassion you can trust. From check-
                    <br />
                    ups to advanced treatments, we’re with you every step.Modern technology
                    meets heartfelt care in everything we do.Because when you <br /> feel your
                    best, life feels better too.
                </motion.p>
            </div>
        </div>
    );
}

export default ServiceText;
