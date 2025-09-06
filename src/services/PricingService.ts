import axiosInstance from "../utils/axiosInstance.ts";

export const PlanServices = {
    async getAllPlans() {
        const response = await axiosInstance.get("/plans");
        return response.data.data;
    }};
