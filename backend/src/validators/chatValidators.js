import { z } from "zod";

const objectId = (name) =>
  z.string().regex(/^[a-f\d]{24}$/i, `Invalid ${name}`).nullish();

export const chatSchema = z.object({
  message: z
    .string("Message is required")
    .trim()
    .min(1, "Message is required")
    .max(2000, "Message must be at most 2000 characters"),
  conversationId: objectId("conversationId"),
  documentId: objectId("documentId"),
});
