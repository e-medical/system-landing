import { useState, useEffect, useCallback } from "react";

export const useVideoModal = () => {
    const [isOpen, setIsOpen] = useState(false);

    const openModal = () => setIsOpen(true);
    const closeModal = () => setIsOpen(false);

    const handleEsc = useCallback((e: KeyboardEvent) => {
        if (e.key === "Escape") closeModal();
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [isOpen, handleEsc]);

    return { isOpen, openModal, closeModal };
};
