import {HashRouter, Routes, Route, Navigate} from 'react-router-dom';
import NotFound from './Pages/NotFound';
import Landing from "./Pages/Landing.tsx";
import FaviconHandler from "./Components/FaviconHandler.tsx";
import Checkout from "./Pages/Checkout.tsx";
import { Toaster } from "react-hot-toast";
import Privacypolicy from "./Pages/privacypolicy.tsx";
import Termsandconditions from "./Pages/Termsandconditions.tsx";
import Trademark from "./Pages/Trademark.tsx";
import FAQ from "./Pages/Faqpage.tsx";
import Articles from "./Pages/Articles.tsx";
import ContactUs from "./Pages/ContactUs.tsx";
import PricingPlans from "./Pages/Pricing&Plans.tsx";
import Approvel from "./Components/Approvel.tsx";

function AppRoutes() {
    return (
        <HashRouter>
            <FaviconHandler />
            <Toaster position="top-right" />

            <Routes>
                <Route path="/" element={<Navigate to="/home/process/emedilk" replace />} />
                <Route path="/home/process/emedilk" element={<Landing />} />
                <Route path="/home/process/emedilk/pricing/checkout" element={<Checkout />} />
                <Route path="/home/process/emedilk/privacypolicy" element={<Privacypolicy/>}/>
                <Route path="/home/process/emedilk/terms&conditions" element={<Termsandconditions/>}/>
                <Route path="/home/process/emedilk/trademark" element={<Trademark/>}/>
                <Route path="/home/process/emedilk/faq" element={<FAQ/>}/>
                <Route path="/home/process/emedilk/latestarticles" element={<Articles/>}/>
                <Route path="/home/process/emedilk/contactus" element={<ContactUs/>}/>
                <Route path="/home/process/emedilk/pricing&plans" element={<PricingPlans/>}/>
                <Route path="/home/process/emedilk/approvelpending" element={<Approvel/>}/>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </HashRouter>
    );
}

export default AppRoutes;
