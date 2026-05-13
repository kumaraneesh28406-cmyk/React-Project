import mongoose from "mongoose";
const UserSchema=new mongoose.Schema({
    FirstName:{
        type:String,
        required:true,
    },
    lastName:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        },
        password:{
            type:String,
            required:true,
            },
            role:{
                type:String,
                default:true,
            },
            profilePic:{
                type:String,
            },
},{timestamps:true});
const Usermodel=mongoose.model("User",UserSchema);
export default Usermodel;