import { getAllUsers, addUser, getUser, removeUser } from "./request";
import { parseId } from "./utils/helper";

export async function userRoutes(req: Request) {
  const url = new URL(req.url);

  const routes: Record<string, (req: Request, id?: number) => Promise<Response>> = {
    "GET:/users": () => getAllUsers(),
    "POST:/users": (req) => addUser(req),
    "GET:/users/:id": (_req, id) => getUser(id!),
    "DELETE:/users/:id": (_req, id) => removeUser(id!),
  };

  // match `/users` exactly
  const key = `${req.method}:${url.pathname}`;
  if (routes[key]) return routes[key](req);

  // match `/users/:id`
  if (url.pathname.startsWith("/users/")) {
    const id = parseId(url);
    if (id === null) return new Response("Invalid or missing User ID", { status: 400 });

    const dynamicKey = `${req.method}:/users/:id`;
    if (routes[dynamicKey]) return routes[dynamicKey](req, id);
  }

  // fallback
  return new Response("Not Found", { status: 404 });
}
