import { z } from "zod";

export const memoSchema = z.object({
  id: z.number().min(1, "ID is required"),
  title: z.string().min(1, "Title is required"),
  priority: z.string().min(1, "Priority is required"),
  category: z.string().min(1, "Category is required"),
  description: z.string().min(1, "Description is required"),
});

export const memoFormSchema = memoSchema.omit({ id: true });
