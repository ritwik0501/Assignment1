import { db } from "../config/db.ts";
import { eq } from "drizzle-orm";
import { users } from "../config/schema/userschema.ts";

export class UserRepository {
  static async createUser(data: { name: string; email: string; password: string }) {
    const result = await db.insert(users).values(data).returning();
    return result[0];
  }

  static async getUserByEmail(email: string) {
    return await db.select().from(users).where(eq(users.email, email)).limit(1).then(res => res[0]);
  }
}
