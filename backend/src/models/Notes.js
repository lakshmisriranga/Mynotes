import mongoose from "mongoose";

// 1. create schema
// 2. model based on that shema


const noteSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    content:{
        type:String,
        required:true
    }
},
{timestamps:true});

export default mongoose.model("Note", noteSchema);