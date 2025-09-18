import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "./src/models/*",  // where your tables are defined
  out: "./drizzle",          // migration output folder
  dialect: "postgresql",
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
