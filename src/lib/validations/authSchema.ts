import { z } from "zod";

export const authSchema = z.object({
    phone: z
        .string()
        .regex(/^09\d{9}$/, "Phone number must be an Iranian 11-digit number starting with 09"),
});

export type AuthFormValues = z.infer<typeof authSchema>;
