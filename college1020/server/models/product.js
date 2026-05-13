import mongoose from "mongoose";
const ProductSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
    },
    price:{
        type:String,
        required:true,
    },
    qty:{
        type:String,
        required:true,
    },
    active:{
        type:Boolean,
        default:true,
    },
    images:{
        type:[String],
        required:true,
    },
    department:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"department",
        required:true,
    },
},{timestamps:true});
const Productmodel=mongoose.model("product",ProductSchema);
export default Productmodel;