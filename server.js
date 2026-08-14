require("dotenv").config();

const createApp = require("./src/app");
const connectDB = require("./src/config/db");

const PORT = process.env.PORT || 3002;

async function start() {
  await connectDB();

  const app = createApp();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
