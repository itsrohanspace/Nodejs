import { pgTable, serial, varchar, text, timestamp } from "drizzle-orm/pg-core";
import { db } from "../config/db";
import { eq } from "drizzle-orm";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),

  email: varchar("email", { length: 255 })
    .notNull()
    .unique(),

  nameFirst: varchar("name_first", { length: 100 }).notNull(),
  nameLast: varchar("name_last", { length: 100 }).notNull(),

  bio: text("bio"),

  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const createUser = async (data: any) => {
  return await db.insert(users).values(data).returning();
};

export const getAllUsers = async () => {
  return await db.select().from(users);
};

export const getUserById = async (id: number) => {
  return await db.select().from(users).where(eq(users.id, id));
};

export const deleteUser = async (id: number) => {
  return await db.delete(users).where(eq(users.id, id));
};
