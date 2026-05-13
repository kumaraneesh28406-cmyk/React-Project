import mongoose from "mongoose";
const DepartmentSehema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    image:{
        type:String,
        required:true,
    },


        university:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"university",
        required:true,
    },
},
{timestamps:true}
);

 const Departmentmodel=mongoose.model("department",DepartmentSehema);
 export default Departmentmodel;
