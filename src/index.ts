import { userRoutes } from "./models/users/routes";

const PORT = Number(process.env.PORT) || 3000;

Bun.serve({
  port: PORT,
  fetch(req) {
    const url = new URL(req.url);

    if (url.pathname.startsWith("/users")) {
      return userRoutes(req);
    }

    return new Response("Hello from Bun API 🚀", { status: 200 });
  },
});

console.log(`✅ Server running at http://localhost:${PORT}`);
