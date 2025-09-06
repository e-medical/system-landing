// services/faqService.ts
import axiosInstance from "../utils/axiosInstance";

export const fetchFaqs = async () => {
    return await axiosInstance.get("/faqs");



};
