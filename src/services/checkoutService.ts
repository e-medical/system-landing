import axiosInstance from "../utils/axiosInstance.ts";

export const createSubscription = async (data:any) => {
    return await axiosInstance.post("/subscriptions/checkout", data,{
        headers:{
            'Content-Type':'multipart/form-data',
        },
    });

}

