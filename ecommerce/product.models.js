import mongoose from "mongoose";


const productSchema = new mongoose.Schema({
    name : {
        type : String,
        required : true,
    },
    description :{
        type : String,
        required : true,
    },
    productImage :{
        type :String,
        required :true,
    },
    postedBy :{
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    category :[
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Category",
            required : true,
        }
    ],
    quantity :{
        type : Number,
        required :true,
        default:0,
    },
    price :{
        type : Number,
        required : true,
        default :0,
    },


} , {timestamps : true});


export const Product = mongoose.model("Product" , productSchema);