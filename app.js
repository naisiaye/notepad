import express from "express";
const app = express();
export default app;

app.use(express.json());

import notesRouter from "./api/notes";
app.use("/notes", notesRouter);

// Simple logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

// Catch-all error-handling middleware
app.use((err, req, res, next) => {
  res.status(500).send("Sorry! Something went wrong :(");
});
