import React, { useState } from "react";
import { contactSchema } from "../schemas/contactSchema";
import { sendInquiry } from "../services/inquiryService";
import { showSuccessToast, showErrorToast } from "../utils/toast";

const Contact: React.FC = () => {
    const [form, setForm] = useState({
        fullName: "",
        email: "",
        contact: "",
        message: "",
    });

    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setErrors({ ...errors, [e.target.name]: "" });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const validation = contactSchema.safeParse(form);
        if (!validation.success) {
            const fieldErrors: any = {};
            validation.error.errors.forEach((err) => {
                if (err.path[0]) fieldErrors[err.path[0]] = err.message;
            });
            setErrors(fieldErrors);
            return;
        }

        try {
            setLoading(true);
            await sendInquiry(form);
            showSuccessToast("Message sent successfully!");
            setForm({ fullName: "", email: "", contact: "", message: "" });
            setErrors({});
        } catch (err: any) {
            showErrorToast(err?.message || "Failed to send message.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="relative overflow-hidden px-4 py-12 sm:px-6 md:px-12 lg:px-24 xl:px-32 2xl:px-48 bg-white">
            <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row items-start justify-between gap-10 lg:gap-16 xl:gap-20">
                {/* Left - Contact Info */}
                <div className="w-full lg:w-1/2 space-y-6 relative">
                    <div className="absolute top-[50px] left-[50px] opacity-20 w-40 h-40 bg-primary/50 blur-3xl rounded-full z-0" />
                    <div className="relative z-10">
                        <p className="text-[13px] sm:text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] font-poppins font-medium text-primary mb-4">
                            CONTACT US
                        </p>
                        <h2 className="text-3xl sm:text-4xl md:text-4xl font-poppins font-medium leading-tight mb-6">
                            Get In Touch With Us
                        </h2>
                        <p className="text-gray-400 font-poppins text-[14px] md:text-[15px] mb-10">
                            Let us know how we can help your practice grow with powerful software solutions tailored to your specialty.
                        </p>
                    </div>

                    <div className="space-y-6 relative z-10">
                        <div className="flex items-start gap-4">
                            <div className=" p-3 rounded-full text-xl">📍</div>
                            <div>
                                <p className="font-semibold font-poppins text-gray-800">Our Location</p>
                                <p className="text-gray-600 font-poppins text-sm">10500 Padukka, Colombo, Sri Lanka</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className="p-3 rounded-full text-xl">📞</div>
                            <div>
                                <p className="font-semibold font-poppins text-gray-800">Phone Number</p>
                                <p className="text-gray-600 font-poppins text-sm">(+94) 71 6727 237</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <div className=" p-3 rounded-full text-xl">📧</div>
                            <div>
                                <p className="font-semibold font-poppins text-gray-800">Email Address</p>
                                <p className="text-gray-600 font-poppins text-sm">info@emedi.lk</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right - Contact Form */}
                <div className="w-full lg:w-1/2 relative z-10">
                    <div className="absolute bottom-[-40px] right-[-40px] w-40 h-40 bg-primary/50 blur-3xl rounded-full z-0" />
                    <div className="bg-gray-100 p-6 sm:p-8 rounded-xl shadow-md z-10 relative">
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <input
                                    type="text"
                                    name="fullName"
                                    placeholder="Your Name"
                                    value={form.fullName}
                                    onChange={handleChange}
                                    className="w-full p-3 font-poppins rounded-md text-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                                {errors.fullName && <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>}
                            </div>

                            <div>
                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Your Email"
                                    value={form.email}
                                    onChange={handleChange}
                                    className="w-full p-3 font-poppins rounded-md text-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                            </div>

                            <div>
                                <input
                                    type="tel"
                                    name="contact"
                                    placeholder="Your Phone"
                                    value={form.contact}
                                    onChange={handleChange}
                                    className="w-full p-3 font-poppins rounded-md text-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                            </div>

                            <div>
                <textarea
                    name="message"
                    placeholder="Your Message"
                    rows={4}
                    value={form.message}
                    onChange={handleChange}
                    className="w-full p-3 font-poppins rounded-md text-gray-800 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary"
                ></textarea>
                                {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full font-poppins bg-primary text-white p-3 rounded-md hover:bg-teal-800 transition font-medium disabled:opacity-50"
                            >
                                {loading ? "Sending..." : "Send Message"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
