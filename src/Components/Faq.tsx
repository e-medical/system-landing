import { useEffect, useState, memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { fetchFaqs } from "../services/faqService";
import type { FaqItem } from "../schemas/faqSchema";

const MotionFaqItem = memo(function MotionFaqItem({
                                                      item,
                                                      index,
                                                      isOpen,
                                                      onToggle,
                                                  }: {
    item: { question: string; answer: string };
    index: number;
    isOpen: boolean;
    onToggle: (index: number) => void;
}) {
    const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

    return (
        <motion.div
            ref={ref}
            layout
            className="border border-gray-300 rounded-2xl bg-white"
            transition={{ layout: { duration: 0.3, ease: "easeInOut" } }}
        >
            <button
                onClick={() => onToggle(index)}
                className="w-full flex justify-between items-center px-6 py-4 text-left"
                aria-expanded={isOpen}
            >
        <span className="text-lg sm:text-xl font-poppins font-medium text-gray-900">
          {item.question}
        </span>
                <motion.svg
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.25 }}
                    className={`w-5 h-5 ${isOpen ? "text-primary" : "text-gray-500"}`}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </motion.svg>
            </button>

            <AnimatePresence initial={false}>
                {isOpen && inView && (
                    <motion.div
                        key="content"
                        initial={{ opacity: 0, scaleY: 0.95 }}
                        animate={{ opacity: 1, scaleY: 1 }}
                        exit={{ opacity: 0, scaleY: 0.95 }}
                        transition={{ duration: 0.25, ease: "easeOut" }}
                        className="px-6 pb-4 text-sm font-medium font-poppins text-gray-700 origin-top"
                    >
                        {item.answer}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
});

function Faq() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const [faqData, setFaqData] = useState<FaqItem[]>([]);
    const [error, setError] = useState<string | null>(null);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    useEffect(() => {
        const getFaqs = async () => {
            try {
                const data = await fetchFaqs();
                console.log(data.data.data)
                setFaqData(data.data.data);
            } catch (err: any) {
                setError(err?.message || "Failed to fetch FAQs");
            }
        };

        getFaqs();
    }, []);

    return (
        <section className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="absolute top-0 left-0 w-40 h-40 bg-teal-600 rounded-full blur-3xl opacity-20 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-40 h-40 bg-primary rounded-full blur-3xl opacity-20 pointer-events-none" />

            <h2 className="text-3xl sm:text-4xl md:text-4xl font-poppins font-medium text-center mb-10">
                Frequently Asked Questions
            </h2>

            {error && <p className="text-red-500 text-center mb-4">{error}</p>}

            <div className="space-y-4">
                {faqData.map((item, index) => (
                    <MotionFaqItem
                        key={index}
                        item={item}
                        index={index}
                        isOpen={openIndex === index}
                        onToggle={toggle}
                    />
                ))}
            </div>
        </section>
    );
}

export default Faq;
