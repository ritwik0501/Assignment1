import {
  pgTable,
  serial,
  varchar,
  timestamp
} from "drizzle-orm/pg-core";

 export const users = pgTable("users", {
  id: serial("id").primaryKey(),

  name: varchar("name", { length: 100 }).notNull(),

  email: varchar("email", { length: 150 }).notNull().unique(),

  password: varchar("password", { length: 255 }), 

  createdAt: timestamp("created_at").defaultNow().notNull(),

});




