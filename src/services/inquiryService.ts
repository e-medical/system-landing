// services/inquiryService.ts
import axiosInstance from "../utils/axiosInstance";
import type { ContactFormData } from "../schemas/contactSchema";

export const sendInquiry = async (data: ContactFormData) => {
    const res = await axiosInstance.post("/inquiries", data); //
    return res.data;
};
