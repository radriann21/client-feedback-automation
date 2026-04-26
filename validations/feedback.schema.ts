import { z } from "zod";

export const feedbackShema = z.object({
  feedback: z
    .string("The message is obligatory.")
    .min(20, "It should have at least 20 characters")
    .max(200, "It should be not more than 200 characters"),
});

export type feedbackSchemaType = z.infer<typeof feedbackShema>; 