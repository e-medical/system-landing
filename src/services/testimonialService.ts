import axiosInstance from "../utils/axiosInstance";

export interface Testimonial {
    doctorName: string;
    specialization: string;
    avatar?: string;
    testimonial: {
        message: string;
        date?: string;
    };
}

export const fetchTestimonials = async (): Promise<Testimonial[]> => {
    const response = await axiosInstance.get("doctors/with-testimonials");
    return response.data.data.doctors;
};
