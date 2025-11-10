
import { NotesRepository } from "../repositories/notes.repo.js";

interface CreateNoteDTO {
  title: string;
  content: string;
  userId: number;
}

interface UpdateNoteDTO {
  title?: string;
  content?: string;
}

export class NotesService {
 
  static async createNote(payload: CreateNoteDTO) {
    try {
      const note = await NotesRepository.createNote(payload);

      return {
        success: true,
        message: "Note created successfully",
        data: note,
      };
    } catch (error: any) {
      console.error("Service:createNote =>", error);

      return {
        success: false,
        message: "Failed to create note",
        error: error.message,
      };
    }
  }


  static async getNotesByUser(userId: number) {
    try {
      const notes = await NotesRepository.getNotesByUser(userId);

      return {
        success: true,
        message: "Notes fetched successfully",
        data: notes,
      };
    } catch (error: any) {
      console.error("Service:getNotesByUser =>", error);

      return {
        success: false,
        message: "Failed to fetch notes",
        error: error.message,
      };
    }
  }

  
  static async getNoteById(id: number) {
    try {
      const note = await NotesRepository.getNoteById(id);

      return {
        success: true,
        message: note ? "Note fetched" : "Note not found",
        data: note,
      };
    } catch (error: any) {
      console.error("Service:getNoteById =>", error);

      return {
        success: false,
        message: "Failed to fetch note",
        error: error.message,
      };
    }
  }

  
 static async getAllNotes() {
    try {
      const notes = await NotesRepository.getAllNotes();

      return {
        success: true,
        message: notes.length > 0 ? "Notes fetched" : "No notes found",
        data: notes,
      };
    } catch (error: any) {
      console.error("Service:getAllNotes =>", error);

      return {
        success: false,
        message: "Failed to fetch notes",
        error: error.message,
      };
    }
  }

  static async updateNote(id: number, data: UpdateNoteDTO) {
    try {
      const updated = await NotesRepository.updateNote(id, data);

      return {
        success: true,
        message: updated ? "Note updated successfully" : "Note not found",
        data: updated,
      };
    } catch (error: any) {
      console.error("Service:updateNote =>", error);

      return {
        success: false,
        message: "Failed to update note",
        error: error.message,
      };
    }
  }


  static async deleteNote(id: number) {
    try {
      const deleted = await NotesRepository.deleteNote(id);

      return {
        success: true,
        message: deleted ? "Note deleted successfully" : "Note not found",
        data: deleted,
      };
    } catch (error: any) {
      console.error("Service:deleteNote =>", error);

      return {
        success: false,
        message: "Failed to delete note",
        error: error.message,
      };
    }
  }
}
