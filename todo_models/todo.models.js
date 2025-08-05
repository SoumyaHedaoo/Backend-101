import mongoose from "mongoose";
import { boolean } from "webidl-conversions";

const todoSchema = new mongoose.Schema({

        content : {
            type : String,
            required : true,
        },
        compelete :{
            type :boolean,
            default : false,
        },
        createdBy :{
            type : mongoose.Schema.Types.ObjectId,
            ref : "User"
        },
        subTodos : [
            {
                type : mongoose.Schema.Types.ObjectId,
                ref : "SubTodo"
            }
        ]

    } , {timestamps : true}
);


export const Todo = mongoose.model("Todo" , todoSchema);