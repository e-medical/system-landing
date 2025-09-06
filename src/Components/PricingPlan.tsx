import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PlanSelectModal from "./PlanSelectModal";
import { checkUser } from "../services/authService.ts";
import { PlanServices } from "../services/PricingService.ts";

type BillingCycle = "MONTHLY" | "YEARLY";

interface PricingOption {
    tier: string;
    price: {
        MONTHLY: number;
        YEARLY: number;
    };
    suggested: string;
    features: string[];
}

const customPlan: PricingOption = {
    tier: "Custom",
    price: { MONTHLY: 0, YEARLY: 0 },
    suggested: "Let's tailor a plan for you",
    features: [
        "Flexible Features",
        "Scalable Options",
        "Dedicated Support",
        "Custom Integrations",
        "Enterprise Solutions",
    ],
};

export default function PricingPlan() {
    const [billing, setBilling] = useState<BillingCycle>("YEARLY");
    const [selectedPlan, setSelectedPlan] = useState<PricingOption | null>(null);
    const [pricingOptions, setPricingOptions] = useState<PricingOption[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPlans = async () => {
            try {
                const plans = await PlanServices.getAllPlans();
                const mappedPlans: PricingOption[] = plans.map((plan: any) => ({
                    tier: plan.name,
                    price: {
                        MONTHLY: plan.monthlyPrice,
                        YEARLY: plan.yearlyPrice,
                    },
                    suggested: "21 Days TRIAL",
                    features: plan.subFeatures || [],
                }));
                setPricingOptions([...mappedPlans, customPlan]);
            } catch (error) {
                console.error("Error fetching plans", error);
            }
        };

        fetchPlans();
    }, []);

    return (
        <section className="px-4 py-16 bg-gradient-to-b from-primary to-white">
            <div className="text-center mb-12">
                <h2 className="text-4xl font-medium font-poppins mb-2 text-white">
                    Plans & Pricing
                </h2>
                <p className="text-gray-200 font-medium font-poppins">
                    All plans start with a TRIAL, no credit card required.
                </p>

                <div className="inline-flex mt-6 bg-gray-100 rounded-full p-1">
                    <button
                        className={`px-4 py-1 rounded-full text-sm font-medium font-poppins transition ${
                            billing === "YEARLY" ? "bg-white shadow text-black" : "text-gray-500"
                        }`}
                        onClick={() => setBilling("YEARLY")}
                    >
                        Annual Plans
                    </button>
                    <button
                        className={`px-4 py-1 font-poppins rounded-full text-sm font-medium transition ${
                            billing === "MONTHLY" ? "bg-white shadow text-black" : "text-gray-500"
                        }`}
                        onClick={() => setBilling("MONTHLY")}
                    >
                        Monthly Plans
                    </button>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3 xl:grid-cols-4 max-w-7xl mx-auto">
                {pricingOptions.map((plan, i) => (
                    <motion.div
                        key={plan.tier}
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white rounded-2xl shadow-md border font-poppins border-gray-200 flex flex-col"
                    >
                        <div className="p-6 text-center">
                            <h3 className="text-xl font-poppins font-semibold mb-2">{plan.tier}</h3>
                            <p className="text-4xl font-bold font-poppins min-h-[48px]">
                                {plan.price[billing] > 0 ? (
                                    <>
                                        {plan.price[billing]} LKR
                                        <span className="text-sm font-poppins font-normal">
                                            /{billing === "MONTHLY" ? "month" : "year"}
                                        </span>
                                    </>
                                ) : (
                                    <span className="text-4xl font-bold font-poppins">Contact Us</span>
                                )}
                            </p>
                            <p className="text-sm text-gray-500 font-poppins mt-2">{plan.suggested}</p>

                            <button
                                className="mt-6 w-full font-poppins font-medium bg-primary text-white py-2 rounded-xl hover:bg-teal-600 transition"
                                onClick={() => {
                                    const userData = checkUser();
                                    if (userData) {
                                        if (plan.tier !== "Custom") {
                                            setSelectedPlan(plan);
                                        } else {
                                            navigate("/home/process/emedilk/contactus");
                                        }
                                    }
                                }}
                            >
                                {plan.tier === "Custom" ? "Contact Sales" : "Start free trial"}
                            </button>
                        </div>

                        <div className="border-t font-poppins px-6 py-4 text-sm text-gray-700">
                            {plan.features.slice(0, 14).map((feature, idx) => (
                                <div key={idx} className="flex font-poppins items-center gap-2 mb-2">
                                    <span className="text-green-500 font-poppins">✓</span> {feature}
                                </div>
                            ))}
                            {plan.features.length > 18 && (
                                <div className="text-gray-400 text-xs font-poppins mt-2 italic">
                                    + {plan.features.length - 18} more features...
                                </div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>

            {selectedPlan && (
                <PlanSelectModal
                    isOpen={!!selectedPlan}
                    onClose={() => setSelectedPlan(null)}
                    planTier={selectedPlan.tier}
                    planPrice={selectedPlan.price[billing]}
                    billing={billing}
                />
            )}
        </section>
    );
}
