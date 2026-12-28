import ApiError from "./ApiError.js";
export const toAiError = (err) => {
  const cause = err?.lastError ?? err;
  console.error("Gemini request failed:", cause?.message ?? cause);

  if (cause?.statusCode === 429) {
    return new ApiError(429, "The AI usage limit was reached. Please wait a minute and try again");
  }
  return new ApiError(502, "The AI service is unavailable. Please try again later");
};
