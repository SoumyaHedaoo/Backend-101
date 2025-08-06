import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
    houseNo : {
      type :String,  
    },
    street : {
        type :String,
        required: true,
    },
    area :{
        type : String,
        required :true,
    },
    city :{
        type : String,
        required : true,
    },
    pincode :{
        type : Number,
        required :true,
    },
    country :{
        type : String,
        required : true,
    }
});

const addedProducts = new mongoose.Schema({
    productId : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Product"
    },
    quantity :{
        type : Number,
        required :true,
        default :1,
    }
    
});


const orderSchema = new mongoose.Schema({
    orderPrice :{
        type :Number,
        required :true,
    },
    owner :{
        type : mongoose.Schema.Types.ObjectId,
        ref : "user"
    },
    orderItems :{
        type :[addedProducts]
    },
    address : {
        type : addressSchema,
        required : true,
    },
    status :{
        type : String,
        required : true,
        enum : ["Completed" , "pending" , "Cancelled"],
        
    }
} , {timestamps:true});


export const Order = mongoose.model("Order" , orderSchema)