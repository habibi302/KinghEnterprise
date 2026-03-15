const fs = require("fs");
const app = require("./app");
const { connectDatabase } = require("./config/database");
const { port, uploadsDir } = require("./config/env");
const { seedDefaultData } = require("./services/seedService");

async function startServer() {
  fs.mkdirSync(uploadsDir, { recursive: true });
  await connectDatabase();
  await seedDefaultData();

  app.listen(port, () => {
    console.log(`Server started successfully on port ${port}.`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start the server.", error);
  process.exit(1);
});
