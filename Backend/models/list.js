import mongoose from "mongoose";

const listSchema=new mongoose.Schema({
    listTitle:{
        type:String,
        required:true,
    },
    Description:{
        type:String,
        required:true, 
    },
    Created_By:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
    },
    imageUrl:{
        type:String,
    },
    addedAt:{
        type:Date,
        default:Date.now,
    },
    category:{
        type:String,
        enum:["Personal","Work","Other"],
        default:"Personal",
    },
    visibility:{
        type:String,
        enum:["Public","Private"],
        default:"Private",
    }  
},{timestamps:true});

const List=mongoose.model("List",listSchema);

export default List;