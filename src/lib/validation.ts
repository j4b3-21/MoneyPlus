import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Enter your full name")
    .max(80, "Name is too long")
    .refine((value) => !/[<>]/.test(value), "Remove unsupported characters"),
  phone: z
    .string()
    .trim()
    .regex(
      /^(?:\+91[\s-]?)?[6-9]\d{9}$/,
      "Enter a valid 10-digit Indian mobile number",
    ),
  category: z.string().max(100).optional(),
  description: z
    .string()
    .trim()
    .max(1500, "Description must be 1,500 characters or fewer")
    .optional(),
  website: z.string().max(0).optional(),
});

