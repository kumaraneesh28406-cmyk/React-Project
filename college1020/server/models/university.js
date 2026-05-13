import mongoose from "mongoose";
const UniversitySehema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    image:{
        type:String,
         required:true,
    },
},
{timestamps:true}
);

 const Universitymodel=mongoose.model('university',UniversitySehema);
 export default Universitymodel;

    
