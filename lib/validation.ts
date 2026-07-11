import { z } from "zod";

export const authSchema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  password: z.string().min(8).max(128),
});

export const progressSchema = z.object({
  questionId: z.number().int().positive(),
  solved: z.boolean(),
});

export const progressBulkSchema = z.object({
  updates: z.array(progressSchema).max(1000),
});

export type AuthInput = z.infer<typeof authSchema>;
export type ProgressInput = z.infer<typeof progressSchema>;
export type ProgressBulkInput = z.infer<typeof progressBulkSchema>;
