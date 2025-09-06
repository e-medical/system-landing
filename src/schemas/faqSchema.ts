// schemas/faqSchema.ts
import { z } from "zod";

export const faqItemSchema = z.object({
    question: z
        .string()
        .min(10, "Question must be at least 10 characters")
        .max(750, "Question must be at most 750 characters"),
    answer: z
        .string()
        .min(10, "Answer must be at least 10 characters")
        .max(750, "Answer must be at most 750 characters"),
});

export const faqListSchema = z.array(faqItemSchema);

export type FaqItem = z.infer<typeof faqItemSchema>;
