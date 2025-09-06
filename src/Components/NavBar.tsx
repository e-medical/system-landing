import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
    IconButton,
    Drawer,
    List,
    ListItemButton,
    ListItemText,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import logo from "../../public/assets/logo.webp";
import { useNavBar } from "../Hooks/useNavBar.ts";
import type { JSX } from "react";

const navLinks: string[] = [
    "HOME",
    "DOCTORS",
    "SERVICES",
    "PRICING",
    "ABOUT",
    "CONTACT",
];

function NavBar(): JSX.Element {
    const {
        active,
        setActive,
        containerRef,
        positions,
        isReady,
        drawerOpen,
        setDrawerOpen,
    } = useNavBar(navLinks);

    const observerRef = useRef<IntersectionObserver | null>(null);

    const scrollToSection = (link: string) => {
        if (link === "HOME") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            return;
        }
        const section = document.getElementById(link);
        if (section) {
            const yOffset = -20;
            const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: "smooth" });
        }
    };

    // ✅ Auto-update active nav based on scroll
    useEffect(() => {
        const sectionIds = navLinks.map((link) => document.getElementById(link)).filter(Boolean) as HTMLElement[];

        if (observerRef.current) {
            observerRef.current.disconnect();
        }

        observerRef.current = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute("id");
                        if (id) setActive(id);
                    }
                }
            },
            {
                root: null,
                rootMargin: "0px 0px -60% 0px", // Trigger earlier while scrolling up
                threshold: 0.25,
            }
        );

        sectionIds.forEach((section) => {
            observerRef.current?.observe(section);
        });

        return () => {
            observerRef.current?.disconnect();
        };
    }, [setActive]);

    return (
        <div className="w-full px-4 sm:px-6 md:px-8 lg:px-12 flex items-center justify-center overflow-hidden">
            <div className="w-full max-w-[1100px] rounded-[40px] h-[55px] flex items-center justify-between px-6 relative z-10 bg-white">
                {/* Logo */}
                <div className="flex items-center">
                    <img src={logo} alt="Logo" className="h-9 w-auto" />
                </div>

                {/* Nav Links Desktop */}
                <div
                    ref={containerRef}
                    className="relative hidden lg:flex items-center gap-8 justify-center flex-1"
                >
                    {isReady && positions[active] && (
                        <motion.div
                            layoutId="nav-pill"
                            className="absolute h-9 bg-[#429CA5] rounded-full z-0"
                            initial={false}
                            animate={{
                                left: positions[active].left,
                                width: positions[active].width,
                            }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            style={{
                                top: "50%",
                                transform: "translateY(-50%)",
                                position: "absolute",
                            }}
                        />
                    )}

                    {navLinks.map((link) => {
                        const isActive = active === link;
                        return (
                            <button
                                key={link}
                                data-link={link}
                                type="button"
                                onClick={() => {
                                    setActive(link);
                                    scrollToSection(link);
                                }}
                                className={`relative z-10 text-sm font-poppins font-medium px-6 py-2 rounded-full transition duration-200 ease-in-out ${
                                    isActive ? "text-white" : "text-gray-700"
                                }`}
                            >
                                {link}
                            </button>
                        );
                    })}
                </div>

                {/* Hamburger Menu */}
                <div className="flex lg:hidden">
                    <IconButton onClick={() => setDrawerOpen(true)} edge="end">
                        <MenuIcon />
                    </IconButton>
                </div>

                {/* Drawer for Mobile */}
                <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
                    <div className="w-64 mt-6">
                        <List>
                            {navLinks.map((link) => (
                                <ListItemButton
                                    key={link}
                                    onClick={() => {
                                        setActive(link);
                                        scrollToSection(link);
                                        setDrawerOpen(false);
                                    }}
                                >
                                    <ListItemText
                                        primary={link}
                                        primaryTypographyProps={{
                                            fontWeight: active === link ? "bold" : "normal",
                                            color: active === link ? "#429CA5" : "inherit",
                                        }}
                                    />
                                </ListItemButton>
                            ))}
                        </List>
                    </div>
                </Drawer>
            </div>
        </div>
    );
}

export default NavBar;
