import express from "express";
import notesRouter from "./routes/notesRoutes.js";
import dotenv from "dotenv";
import {connectDB} from "./config/db.js";
import mongoose from "mongoose";
import Notes from "./models/Notes.js";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());

app.use(express.json());

// rest api:Endpoint
app.use("/api/notes", notesRouter);

connectDB();
 
const Port = process.env.PORT || 5001;

app.listen(Port, () => {
  console.log(`Server is running on port ${Port}`);
});

// mvc - model view controller
// model - data structure
// view - frontend
// controller - business logic

// import express from "express";
// import mongoose from "mongoose";
// import dotenv from "dotenv";

// dotenv.config();

// const app = express();
// app.use(express.json()); // 👈 body parser

// mongoose.connect(process.env.MONGODB_URI)
//   .then(() => console.log("MongoDB Connected"))
//   .catch(err => console.log(err));

// // Schema
// const noteSchema = new mongoose.Schema({
//   title: String,
//   content: String
// });
// const Note = mongoose.model("Note", noteSchema);

// // Routes
// app.get("/api/notes", async (req, res) => {
//   const notes = await Note.find();
//   res.json(notes);
// });

// app.post("/api/notes", async (req, res) => {
//   try {
//     const note = new Note(req.body);
//     await note.save();
//     res.status(201).json(note);
//   } catch (err) {
//     res.status(400).json({ error: err.message });
//   }
// });

// app.listen(process.env.PORT, () =>
//   console.log(`Server running on port ${process.env.PORT}`)
// );
