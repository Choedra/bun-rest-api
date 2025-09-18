import { db } from "../../config/db";
import { users } from "./model";
import { eq } from "drizzle-orm";

export const getUsers = async () => {
  return await db.select().from(users);
};

export const getUserById = async (id: number) => {
  return await db.select().from(users).where(eq(users.id, id));
};

export const createUser = async (name: string, email: string) => {
  return await db.insert(users).values({ name, email }).returning();
};

export const deleteUser = async (id: number) => {
  return await db.delete(users).where(eq(users.id, id)).returning();
};
