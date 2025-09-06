import { useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import logo from "./../../public/assets/logo.webp";
import { checkUser } from "../services/authService.ts";
import { createSubscription } from "../services/checkoutService.ts";
import { showErrorToast, showSuccessToast } from "../utils/toast.ts";

export default function Checkout() {
    const location = useLocation();
    const { state } = location || {};
    const pricingPlan = state || {};

    const billingLabel = pricingPlan.type === "TRIAL" ? "TRIAL" : pricingPlan.billing?.toUpperCase() || "";
    const displayPrice = pricingPlan.type === "TRIAL" ? 0 : pricingPlan.price;
    const optionLabel = pricingPlan.type === "TRIAL" ? "TRIAL" : "PAID";

    const [formData, setFormData] = useState({
        fullName: "",
        hospitalName: "",
        userType: "General",
        email: "",
        address: "",
        contactNumber: "",
    });

    const [paymentType, setPaymentType] = useState("SLIP");
    const [slipFile, setSlipFile] = useState<File | null>(null);

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });

        const userData: any = checkUser();
        if (userData) {
            setFormData({
                fullName: `${userData?.firstName || ""} ${userData?.lastName || ""}`.trim(),
                hospitalName: userData?.businessName || "",
                userType: userData?.hospitalType || "General",
                email: userData?.adminEmail || userData?.email || "",
                address: userData?.address || "",
                contactNumber: userData?.adminContact || "",
            });
        }

        if (pricingPlan.paymentType) {
            setPaymentType(pricingPlan.paymentType);
        }
    }, [pricingPlan]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handlePaymentTypeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setPaymentType(e.target.value);
    };

    const handleSlipFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setSlipFile(e.target.files[0]);
        } else {
            setSlipFile(null);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const userData: any = checkUser();
        if (userData) {
            const formDataToSend = new FormData();
            formDataToSend.append("adminName", formData.fullName.trim());
            formDataToSend.append("adminEmail", formData.email.trim());
            formDataToSend.append("businessName", formData.hospitalName.trim());
            formDataToSend.append("address", formData.address);
            formDataToSend.append("adminContact", formData.contactNumber.trim());
            formDataToSend.append("hospitalType", formData.userType.trim());

            // ✅ Always force correct values for TRIAL plan
            const planData = {
                plan: pricingPlan.plan,
                type: pricingPlan.type === "TRIAL" ? "TRIAL" : pricingPlan.type,
                price: pricingPlan.type === "TRIAL" ? 0 : pricingPlan.price,
                billing: pricingPlan.type === "TRIAL" ? "TRIAL" : pricingPlan.billing,
                paymentType: paymentType,
            };

            formDataToSend.append("pricingPlan", JSON.stringify(planData));

            if (pricingPlan.type !== "TRIAL") {
                if (paymentType === "SLIP" && slipFile) {
                    formDataToSend.append("paymentSlip", slipFile);
                }
            }

            createSubscription(formDataToSend).then((response) => {
                if (response && response.status === 201) {
                    showSuccessToast(response.data.message);
                    setTimeout(() => {
                        window.location.href = import.meta.env.VITE_HMS_ADMIN_URL;
                    }, 2000);
                } else {
                    showErrorToast(response?.data?.message || "Something went wrong.");
                }
            });
        }
    };

    return (
        <section className="min-h-screen bg-gray-50 py-10 px-4 flex items-center justify-center">
            <div className="w-full max-w-6xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 xl:grid-cols-2">
                {/* Left Form */}
                <div className="p-8 sm:p-10 md:p-12">
                    <div className="flex justify-center mb-6">
                        <img src={logo} alt="Logo" className="h-12" />
                    </div>
                    <h2 className="text-2xl font-semibold font-poppins text-gray-800 text-center mb-8">
                        Checkout for <span className="text-primary">{pricingPlan.plan}</span> Plan
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4 font-poppins">
                        <Input label="Full Name *" name="fullName" value={formData.fullName} onChange={handleChange} required />
                        <Input label="Hospital Name" name="hospitalName" value={formData.hospitalName} onChange={handleChange} />
                        <Select label="Type *" name="userType" value={formData.userType} onChange={handleChange} options={["General", "Hospital"]} />
                        <Input label="Email *" name="email" type="email" value={formData.email} onChange={handleChange} required />
                        <Input label="Address *" name="address" value={formData.address} onChange={handleChange} required />

                        <div>
                            <label className="block text-sm font-poppins font-medium mb-1">Contact Number *</label>
                            <div className="flex rounded-md shadow-sm border border-gray-300">
                                <span className="inline-flex items-center px-3 font-poppins bg-gray-100 text-gray-700 text-sm">+94</span>
                                <input
                                    required
                                    type="tel"
                                    name="contactNumber"
                                    value={formData.contactNumber}
                                    onChange={handleChange}
                                    placeholder="77XXXXXXX"
                                    className="flex-1 px-3 font-poppins py-2 focus:outline-none text-sm rounded-r-md"
                                />
                            </div>
                        </div>

                        {/* Payment Type Select */}
                        <Select
                            label="Payment Type *"
                            name="paymentType"
                            value={paymentType}
                            onChange={handlePaymentTypeChange}
                            options={["SLIP", "GATEWAY"]}
                            disabled={pricingPlan.type === "TRIAL"}
                        />

                        {/* Slip Uploader */}
                        <div>
                            <label
                                className={`block text-sm font-poppins font-medium mb-1 ${
                                    pricingPlan.type === "TRIAL" ? "text-gray-400" : ""
                                }`}
                            >
                                Upload Slip (PDF) {pricingPlan.type !== "TRIAL" && paymentType === "SLIP" ? "*" : ""}
                            </label>
                            <input
                                type="file"
                                accept="image/*,application/pdf"
                                onChange={handleSlipFileChange}
                                disabled={pricingPlan.type === "TRIAL" || paymentType !== "SLIP"}
                                className={`w-full border border-gray-300 rounded-md px-3 py-2 text-sm ${
                                    pricingPlan.type === "TRIAL" || paymentType !== "SLIP" ? "bg-gray-100 cursor-not-allowed" : ""
                                }`}
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-primary font-poppins text-white py-3 rounded-md hover:bg-teal-600 transition text-sm font-medium"
                        >
                            Submit & Continue
                        </button>
                    </form>
                </div>

                {/* Right Summary */}
                <div className="bg-gray-100 p-8 sm:p-10 md:p-12 flex flex-col justify-between">
                    <div className="space-y-6">
                        <h3 className="text-xl font-poppins font-semibold text-gray-700">Plan Summary</h3>
                        <div className="bg-white font-poppins rounded-lg shadow-sm p-5 space-y-3 text-sm">
                            <SummaryRow label="Selected Plan:" value={pricingPlan.plan || ""} />
                            <SummaryRow label="Billing Type:" value={billingLabel} />
                            <SummaryRow label="Selected Option:" value={optionLabel} />
                            <SummaryRow label="Base Price:" value={pricingPlan.type === "TRIAL" ? "0 LKR" : `${pricingPlan.price} LKR`} />
                        </div>
                    </div>

                    <div className="mt-8 border-t pt-4">
                        <p className="text-base font-poppins font-semibold text-gray-800">
                            Total Cost: <span className="text-primary">{displayPrice} LKR</span>
                        </p>
                        <p className="text-xs font-poppins text-gray-500 mt-2">
                            * You’ll be contacted via email once your submission is confirmed.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

// ✅ Reusable Components
function Input({ label, name, value, onChange, type = "text", required = false }: any) {
    return (
        <div>
            <label className="block text-sm font-medium mb-1">{label}</label>
            <input
                required={required}
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary text-sm"
            />
        </div>
    );
}

function Select({ label, name, value, onChange, options, disabled = false }: any) {
    return (
        <div>
            <label className="block text-sm font-medium mb-1">{label}</label>
            <select
                name={name}
                value={value}
                onChange={onChange}
                disabled={disabled}
                className={`w-full px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-1 focus:ring-primary text-sm ${
                    disabled ? "bg-gray-100 cursor-not-allowed" : ""
                }`}
            >
                {options.map((opt: string) => (
                    <option key={opt} value={opt}>
                        {opt}
                    </option>
                ))}
            </select>
        </div>
    );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex justify-between">
            <span className="text-gray-600">{label}</span>
            <span className="text-primary font-medium">{value}</span>
        </div>
    );
}
