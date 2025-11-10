import { Router } from "express";
import { NotesController } from "../controllers/notescontroller.ts";

import {authMiddleware} from "../middleware/authtoken.ts"
const router = Router();


router.post("/",authMiddleware, NotesController.createNote);
router.get("/",authMiddleware, NotesController.getAllNotes);

router.get("/user/:userId", authMiddleware,NotesController.getNotesByUser);


router.get("/:id", authMiddleware,NotesController.getNoteById);



router.put("/:id",authMiddleware, NotesController.updateNote);

router.delete("/:id", authMiddleware,NotesController.deleteNote);

export default router;
