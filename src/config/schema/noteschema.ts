import { pgTable, serial, varchar, integer, timestamp, text } from "drizzle-orm/pg-core";
import { users } from "../schema/userschema.ts";


export const notes = pgTable("notes", {
  id: serial("id").primaryKey(),

  title: varchar("title", { length: 255 }).notNull(),

  content: text("content").notNull(),

  userId: integer("user_id")
    .references(() => users.id, { onDelete: "cascade"  })
    .notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),
}
);
