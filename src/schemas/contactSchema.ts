import { z } from "zod";

export const contactSchema = z.object({
    fullName: z.string().min(10, "Name is required"),
    email: z.string().email("Invalid email address"),
    contact: z.string().optional(),
    message: z
        .string()
        .min(10, "Message must be at least 10 characters")
        .max(750, "Message must be at most 720 characters"),
});

export type ContactFormData = z.infer<typeof contactSchema>;
