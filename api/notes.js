import { addNote, getNoteById, getNotes } from "#db/notes";
import express from "express";

const notesRouter = express.Router();

notesRouter.get("/", (req, res, next) => {
  res.send(getNotes());
});

notesRouter.post("/", (req, res, next) => {
  if (!req.body) res.status(400).send("Request must have a body.");
  if (!req.body.text) res.status(400).send("New note must have text.");
  const newNote = addNote(req.body.text);
  res.status(201).send(newNote);
});

notesRouter.get("/:id", (req, res, next) => {
  const foundNote = getNoteById(Number(req.params.id));
  if (!foundNote) res.status(404).send("Could not find note with that id!");
  res.status(200).send(foundNote);
});

export default notesRouter;
