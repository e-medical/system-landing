import { Dialog } from "@headlessui/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import { checkUser } from "../services/authService.ts";
import { showErrorToast } from "../utils/toast.ts";

interface PlanSelectModalProps {
    isOpen: boolean;
    onClose: () => void;
    planTier: string;
    planPrice: number;
    billing: "MONTHLY" | "YEARLY";
}

export default function PlanSelectModal({ isOpen, onClose, planTier, planPrice, billing }: PlanSelectModalProps) {
    const [selection, setSelection] = useState<"TRIAL" | "PAID" | null>(null);
    const navigate = useNavigate();

    const handleSubmit = () => {
        if (!selection) return;
        const userData: any = checkUser();
        if (userData) {
            if (userData.roles.includes("ADMIN")) {
                showErrorToast("user already have a subscription plan");
                return;
            }
            navigate("/home/process/emedilk/pricing/checkout", {
                state: {
                    type: selection,
                    plan: planTier,
                    price: planPrice,
                    billing,
                },
            });
        }
    };

    return (
        <Dialog open={isOpen} onClose={onClose} className="fixed inset-0 z-50 overflow-y-auto">
            <div className="flex min-h-screen items-center justify-center px-4">
                <div className="fixed inset-0 bg-black/80" aria-hidden="true" />
                <Dialog.Panel className="relative bg-white w-full max-w-md sm:max-w-lg md:max-w-xl rounded-2xl p-6 shadow-xl z-50">
                    <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-black">
                        <X className="w-5 h-5" />
                    </button>

                    <Dialog.Title className="text-lg font-poppins font-bold mb-2">Grab Your Own Plan?</Dialog.Title>
                    <p className="text-[12px] font-light font-poppins text-gray-500 mb-4">
                        Choose Your Path to Get Started! Start with a TRIAL to explore all features — no credit card required.
                        Or jump right in with a full-access plan and enjoy uninterrupted service from day one.
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                        <div
                            onClick={() => setSelection("TRIAL")}
                            className={`border p-4 rounded-xl cursor-pointer transition ${
                                selection === "TRIAL" ? "border-primary ring-[0.5px] ring-primary" : "border-gray-300"
                            }`}
                        >
                            <h3 className="font-semibold font-poppins text-lg">TRIAL</h3>
                            <p className="text-[12px] font-poppins text-gray-500">
                                Start with a TRIAL to explore all features — no credit card required.
                            </p>
                            <p className="font-medium font-poppins mt-1">{planTier} — 0 LKR</p>
                        </div>

                        <div
                            onClick={() => setSelection("PAID")}
                            className={`border p-4 rounded-xl cursor-pointer transition ${
                                selection === "PAID" ? "border-primary ring-[0.5px] ring-primary" : "border-gray-300"
                            }`}
                        >
                            <h3 className="font-semibold font-poppins text-lg">PAID</h3>
                            <p className="text-[12px] font-poppins text-gray-500">
                                Full-access plan and enjoy uninterrupted service from day one.
                            </p>
                            <p className="font-medium font-poppins mt-1">
                                {planTier} — {planPrice} LKR/{billing === "MONTHLY" ? "mo" : "yr"}
                            </p>
                        </div>
                    </div>

                    <button
                        className={`w-full py-2 rounded-lg text-white font-poppins font-medium transition ${
                            selection ? "bg-primary hover:bg-teal-600" : "bg-gray-300 cursor-not-allowed"
                        }`}
                        onClick={handleSubmit}
                        disabled={!selection}
                    >
                        Process
                    </button>
                </Dialog.Panel>
            </div>
        </Dialog>
    );
}
