

import { db } from "../config/db.js";
import { notes } from "../config/schema/noteschema.js";
import { eq } from "drizzle-orm";

interface CreateNoteDTO {
  title: string;
  content: string;
  userId: number;
}

export class NotesRepository {

  static async createNote({ title, content, userId }:CreateNoteDTO) {
    const result = await db
      .insert(notes)
      .values({ title, content, userId })
      .returning();

    return result[0];
  }

 
  static async getNotesByUser(userId: number) {
    return await db
      .select()
      .from(notes)
      .where(eq(notes.userId, userId));
  }

  static async getNoteById(id: number) {
    const result = await db
      .select()
      .from(notes)
      .where(eq(notes.id, id));

    return result[0] || null;
  }
 static async getAllNotes() {
    const result = await db.select().from(notes);
    return result; // returns an array of all notes
  }

  static async updateNote(id: number, data: Partial<{ title: string; content: string }>) {
    const updated = await db
      .update(notes)
      .set(data)
      .where(eq(notes.id, id))
      .returning();

    return updated[0];
  }

 
  static async deleteNote(id: number) {
    const deleted = await db
      .delete(notes)
      .where(eq(notes.id, id))
      .returning();

    return deleted[0];
  }
}
