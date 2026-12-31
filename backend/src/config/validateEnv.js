const validateEnv = () => {
  const missing = ["MONGO_URL", "JWT_SECRET"].filter(
    (key) => !process.env[key],
  );
  if (missing.length > 0) {
    console.error(`Missing environment variables: ${missing.join(", ")}`);
    process.exit(1);
  }

  if (process.env.JWT_SECRET.length < 32) {
    console.warn("JWT_SECRET should be at least 32 characters long");
    if (process.env.NODE_ENV === "production") process.exit(1);
  }

  if (!process.env.GEMINI_API_KEY) {
    console.warn(
      "GEMINI_API_KEY is missing: PDF uploads and chat will not work",
    );
  }

  if (!process.env.GROQ_API_KEY) {
    console.warn("GROQ_API_KEY is missing: Voice Mode will not work");
  }

  const chunkSize = Number(process.env.CHUNK_SIZE ?? 2000);
  const chunkOverlap = Number(process.env.CHUNK_OVERLAP ?? 200);
  if (!(chunkOverlap >= 0 && chunkOverlap < chunkSize)) {
    console.error(
      "CHUNK_OVERLAP must be 0 or more and smaller than CHUNK_SIZE",
    );
    process.exit(1);
  }
};

export default validateEnv;
