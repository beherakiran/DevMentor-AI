import "dotenv/config";
import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import validateEnv from "./src/config/validateEnv.js";
import DocumentChunk from "./src/models/DocumentChunk.js";

validateEnv();
await connectDB();

try {
  await DocumentChunk.init();
  await DocumentChunk.createSearchIndexes();
} catch (error) {
  console.error(
    "Vector index setup failed, chat will not work:",
    error.message,
  );
}

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
