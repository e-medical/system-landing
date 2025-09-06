import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";



function Scrolltotopbutton() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 200) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };
    return (

        <button
            onClick={scrollToTop}
            className={`fixed bottom-5 right-5 z-50 bg-secondary text-white p-3 rounded-full shadow-lg hover:bg-orange-300 transition-opacity duration-300 ${
                isVisible ? "opacity-100" : "opacity-0"
            }`}
            aria-label="Scroll to top"
        >
            <ChevronUp size={24}/>
        </button>
    )
}

export default Scrolltotopbutton
