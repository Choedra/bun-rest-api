import { getUsers, getUserById, createUser, deleteUser } from "./service";
import { safeHandler } from "./utils/safe.handler";
import { validateJson } from "./utils/valid.request";


export const getAllUsers = safeHandler(async () => {
  const users = await getUsers();
  return new Response(JSON.stringify(users), { status: 200 });
});

export const getUser = safeHandler(async (id: number) => {
  const user = await getUserById(id);
  if (!user.length) return new Response("User not found", { status: 404 });
  return new Response(JSON.stringify(user[0]), { status: 200 });
});

export const addUser = safeHandler(async (req: Request) => {
  const { valid, body, message } = await validateJson(req, ["name", "email"]);
  if (!valid || !body) return new Response(message, { status: 400 });

  const data = await createUser(body.name, body.email);
  return new Response(JSON.stringify(data), { status: 201 });
});

export const removeUser = safeHandler(async (id: number) => {
  await deleteUser(id);
  return new Response("User deleted successfully", { status: 200 });
});
