import axios from "axios";
import Cookies from "js-cookie";
// import { useNavigate } from 'react-router-dom';

const authUrl = import.meta.env.VITE_AUTH_URL ;

const isSecure = () => window.location.protocol === 'https:';

const axiosInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

axiosInstance.interceptors.request.use(
    (config) => {
        const token = Cookies.get("authToken");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error?.response?.status;

        if ([401, 403].includes(status)) {
            Cookies.remove("authToken",{path:'/',domain:isSecure() ? '.emedi.lk' : ''});
            Cookies.set("currentApp", "LANDING_PAGE",{
                path:'/',
                domain:isSecure() ? '.emedi.lk':'',
                secure:isSecure(),
                sameSite:isSecure() ? 'None' : 'Lax',
                expires:90
            });
           // Cookies.set("redirectAfterLogin", window.location.pathname);


            window.location.href = authUrl;
        }else {
            const userDetails = Cookies.get('currentUser');

            if (userDetails) {
                const parsedUser = JSON.parse(userDetails);

                if (parsedUser.isPlanActive) {
                    window.location.href = import.meta.env.VITE_HMS_ADMIN_URL;
                } else {
                    // ✅ Redirect to your internal app page
                    // window.location.href = import.meta.env.VITE_PRICING_PLAN_URL;
                }

            }
        }
        return Promise.reject(error?.response?.data || error.message);
    }
);

// ✅ Main Redirect Logic
// export const checkAuthAndRedirect = () => {
//     const token = Cookies.get("authToken");
//     const dashboardURL = import.meta.env.VITE_HMS_ADMIN_URL;
//     const pricingURL = "/home/emedilk/pricing&plans";
//     const navigate = useNavigate();
//
//     if (!token ) {
//         Cookies.set("currentApp", "LANDING_PAGE");  // ⬅️ changed from /console to /dashboard (or set your actual protected page)
//         const authUrl = import.meta.env.VITE_AUTH_URL ;
//         window.location.href = authUrl;
//     } else {
//         const userDetails = Cookies.get('currentUser');
//
//         if (userDetails) {
//             const parsedUser = JSON.parse(userDetails);  // 🔑 Parse the string to an object
//
//             console.log(parsedUser);  // Check the full object
//             console.log(parsedUser.isPlanActive);  // Access isPlanActive directly
//
//             const hasPlan = parsedUser.isPlanActive;
//
//             if (!hasPlan || hasPlan === false) {
//                 navigate("/pricing&plans");
//             } else {
//                 window.location.href = import.meta.env.VITE_HMS_ADMIN_URL;
//             }
//         } else {
//             // If no user details found
//             Cookies.set("currentApp", "LANDING_PAGE");
//             const authUrl = import.meta.env.VITE_AUTH_URL;
//             window.location.href = authUrl;
//         }
//
//     }
// };

export default axiosInstance;
