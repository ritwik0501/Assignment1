import type { Request, Response } from "express";
import { NotesService } from "../services/noteservices.js";

export class NotesController {

 
  static async createNote(req: Request, res: Response) {
    try {
      const { title, content, userId } = req.body;

      if (!title || !content || !userId) {
        return res.status(400).json({
          success: false,
          message: "title, content and userId are required",
        });
      }

      const result = await NotesService.createNote({ title, content, userId });
      res.status(result.success ? 201 : 400).json(result);

    } catch (err) {
      console.error("createNote ::", err);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  static async getNotesByUser(req: Request, res: Response) {
    try {
      const userId = Number(req.params.userId);

      if (!userId) {
        return res.status(400).json({
          success: false,
          message: "Invalid userId",
        });
      }

      const result = await NotesService.getNotesByUser(userId);
      res.status(result.success ? 200 : 400).json(result);

    } catch (err) {
      console.error("getNotesByUser ::", err);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  static async getNoteById(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!id) {
        return res.status(400).json({
          success: false,
          message: "Invalid note id",
        });
      }

      const result = await NotesService.getNoteById(id);
      res.status(result.success ? 200 : 404).json(result);

    } catch (err) {
      console.error("getNoteById ::", err);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }

  static async getAllNotes(req: Request, res: Response) {
    try {
      const result = await NotesService.getAllNotes();
      res.status(result.success ? 200 : 404).json(result);
    } catch (err) {
      console.error("getAllNotes ::", err);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }


  static async updateNote(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);
      const { title, content } = req.body;

      if (!id) {
        return res.status(400).json({
          success: false,
          message: "Invalid note id",
        });
      }

      const payload: Record<string, string> = {};
      if (title) payload.title = title;
      if (content) payload.content = content;

      const result = await NotesService.updateNote(id, payload);
      res.status(result.success ? 200 : 404).json(result);

    } catch (err) {
      console.error("updateNote ::", err);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }


  static async deleteNote(req: Request, res: Response) {
    try {
      const id = Number(req.params.id);

      if (!id) {
        return res.status(400).json({
          success: false,
          message: "Invalid note id",
        });
      }

      const result = await NotesService.deleteNote(id);
      res.status(result.success ? 200 : 404).json(result);

    } catch (err) {
      console.error("deleteNote ::", err);
      res.status(500).json({
        success: false,
        message: "Internal server error",
      });
    }
  }
}
