import { z } from "zod";

export const objectId = (name, requiredMessage) =>
  z.string(requiredMessage).regex(/^[a-f\d]{24}$/i, `Invalid ${name}`);

export const chatSchema = z.object({
  message: z
    .string("Message is required")
    .trim()
    .min(1, "Message is required")
    .max(2000, "Message must be at most 2000 characters"),
  conversationId: objectId("conversationId").nullish(),
  documentId: objectId("documentId").nullish(),
});
