import "dotenv/config";
import app from "./app.js";
import { initDb } from "./lib/db.js";

const port = Number(process.env.PORT ?? 8080);

initDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  })
  .catch((err) => {
    console.error("DB init failed:", err);
    process.exit(1);
  });
