import mongoose from "mongoose";
import { type } from "os";

const subTododSchema = new mongoose.Schema({

    title : {
        type :String,
        required :true,
    },
    complete : {
        type : Boolean,
        default : false,
    },
    createdBy :{
        type : mongoose.Schema.Types.ObjectId,
        ref : "Todo"
    }
} , {timestamps : true});


export const SubTodo = mongoose.model("SubTodo" , subTododSchema);