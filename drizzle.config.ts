import { defineConfig } from "drizzle-kit";
import "dotenv/config"

export default defineConfig({
  schema:[ "./src/config/schema/userschema.ts",
"./src/config/schema/noteschema.ts"
  ],
  out: "./drizzle",
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
