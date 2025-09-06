import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import axiosInstance from "../utils/axiosInstance";
import Cookies from "js-cookie";

// ✅ Optional: precise response type
interface ApprovalResponse {
    approval: boolean;
}

// ✅ Check user from cookie
const checkUser = () => {
    const token = Cookies.get("authToken");
    if (token) {
        const userDetails = Cookies.get("userData");
        if (userDetails) return JSON.parse(userDetails);
    } else {
        window.location.href = import.meta.env.VITE_AUTH_URL;
    }
};

// ✅ Single API call to check approval
const checkAccountApproval = async (): Promise<ApprovalResponse> => {
    const { data } = await axiosInstance.get("/hospitals/check-account-approval");
    return data;
};

function Approvel() {
    const hasRun = useRef(false); // ✅ prevents double-run in StrictMode

    useEffect(() => {
        if (hasRun.current) return;
        hasRun.current = true;

        (async () => {
            try {
                const user = checkUser();
                if (!user?.id) return;

                const response = await checkAccountApproval();
                if (response?.approval) {
                    window.location.href = import.meta.env.VITE_HMS_ADMIN_URL;
                }
            } catch {
                // silent fail
            }
        })();
    }, []);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#E0F7FA] to-[#ffffff] px-4">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="bg-white rounded-3xl shadow-2xl p-10 max-w-lg w-full text-center"
            >
                <img src="/assets/logo.webp" alt="Logo" className="w-16 h-16 mx-auto mb-4" />
                <h1 className="text-3xl font-bold text-[#4BA6AE] mb-4">Approval Pending</h1>
                <p className="text-gray-600 text-lg mb-6">
                    Your account is under review. We’ll notify you once it’s approved.
                </p>
                <div className="text-sm text-gray-400">You’ll be redirected automatically once approved.</div>
            </motion.div>
        </div>
    );
}

export default Approvel;
