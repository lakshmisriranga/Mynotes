import express from "express";
import { getNotes, createNote, deleteNote, getAllNotes, updateNote } from "../Controllers/notesController.js";


const notesRouter = express.Router();

// an endpoint is combination of a path and a method (GET, POST, PUT, DELETE)
// an endpoint is combination of a url +http method that performs a specific action
// notesRouter.get("/", getNotes);

notesRouter.get("/", getAllNotes);

notesRouter.post("/", createNote);

notesRouter.put("/:id", updateNote);

notesRouter.delete("/:id", deleteNote);

export default notesRouter;


