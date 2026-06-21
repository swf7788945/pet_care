import { z } from "zod";

export const petTypes = ["CAT", "SMALL_DOG", "LARGE_DOG", "OTHER"] as const;
export const serviceTypes = [
  "BASIC_GROOMING",
  "STYLING",
  "COAT_CARE",
  "CONSULTATION",
] as const;

export const bookingSchema = z.object({
  name: z.string().trim().min(1, "请填写称呼").max(50, "称呼不能超过 50 个字符"),
  phone: z
    .string()
    .trim()
    .min(7, "请输入有效联系电话")
    .max(30, "联系电话不能超过 30 个字符")
    .regex(/^[0-9+\-\s()]+$/, "请输入有效联系电话"),
  petType: z.enum(petTypes),
  service: z.enum(serviceTypes),
  note: z
    .string()
    .trim()
    .max(500, "备注不能超过 500 个字符")
    .optional()
    .transform((value) => value || undefined),
});

export type BookingInput = z.infer<typeof bookingSchema>;
