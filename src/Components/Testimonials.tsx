import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { fetchTestimonials, type Testimonial } from "../services/testimonialService";

export default function TestimonialSection() {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const getTestimonials = async () => {
            try {
                const data = await fetchTestimonials();
                console.log("Fetched Testimonials:", data);
                setTestimonials(data);
            } catch (err: any) {
                console.error("Fetch error:", err);
                setError("Failed to load testimonials.");
            } finally {
                setLoading(false);
            }
        };
        getTestimonials();
    }, []);

    return (
        <section className="px-4 py-16 bg-white">
            <div className="max-w-7xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-3xl sm:text-4xl font-poppins font-medium mb-12 text-gray-900"
                >
                    Words of praise from doctors<br /> using our system.
                </motion.h2>

                {loading && <p className="text-gray-500">Loading testimonials...</p>}
                {error && <p className="text-red-500 font-poppins">{error}</p>}

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="bg-gray-50 rounded-xl p-6 shadow hover:shadow-md transition"
                        >
                            <div className="text-4xl text-primary mb-4 leading-none">“</div>
                            <p className="text-gray-800 font-poppins text-sm mb-6">
                                {t.testimonial?.message || "No testimonial provided."}
                            </p>
                            <div className="flex items-center gap-4">
                                <img
                                    src={t.avatar}  // Default image
                                    alt={t.avatar}
                                    className="w-12 h-12 rounded-full object-cover"
                                />
                                <div className="text-left">
                                    <p className="font-semibold font-poppins text-primary">{t.doctorName}</p>
                                    <p className="text-xs font-poppins text-gray-500">{t.specialization}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
