import Note from '../models/Notes.js';


export async function getAllNotes(req, res) {
  try{
    const notes = await Note.find().sort({createdAt : -1});
    res.status(200).json(notes);
  }catch(error){
    console.error("error in getAllNotes",error);
    res.status(500).json({message:"internal error"});
  }
}

export async function getNotes(req,res){
  try {
    const note = await Note.findById(req.params.id);
    if (!note) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json(note);
  } catch (error) {
    console.error("error in getNote", error);
    res.status(500).json({message:"internal error at getNote"});
  }
}

export async function createNote(req, res) {
  try{
    const {title, content} = req.body;
    const newNote = new Note({title, content});
    await newNote.save();
    res.status(201).json({message:"note created successfully"})
  }catch(error){
    console.error("error in createNote",error);
    res.status(500).json({message:"internal error"});
  }
 }

export async function updateNote(req, res) {
  try {
    const { title, content } = req.body;
    const updatedNote = await Note.findByIdAndUpdate(req.params.id, { title, content }, { new: true });
    if (!updatedNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({ message: "Note updated successfully", note: updatedNote });
  } catch (error) {
    console.error("error in updateNote", error);
    res.status(500).json({ message: "internal error" });
  }
}

export async function deleteNote(req, res) {
  try {
    const deletedNote = await Note.findByIdAndDelete(req.params.id);
    if (!deletedNote) {
      return res.status(404).json({ message: "Note not found" });
    }
    res.status(200).json({ message: "Note deleted successfully", note: deletedNote });
  } catch (error) {
    console.error("error in deleteNote", error);
    res.status(500).json({ message: "internal error" });
  }
}


export default {getAllNotes, createNote, updateNote, deleteNote};