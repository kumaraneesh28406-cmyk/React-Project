import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import mongoose from "mongoose"
dotenv.config()

const app = express();
app.use(express.json());
app.use(cors());
mongoose.connect(process.env.DB_URL).then(() => {
console.log("database connected");
app.listen(process.env.PORT,()=>{
  console.log('server runing at port'+process.env.PORT);
});
  })
  .catch((error)=>{
    console.log("database not connected");
  });