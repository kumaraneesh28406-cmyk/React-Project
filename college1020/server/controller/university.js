import mongoose from "mongoose";
import Universitymodel from "../models/university.js";

 export const CreateUniversity = async (req, res) => {
  try {
    const univData=await Universitymodel.create({ name: req.body.name,
         image: req?.file?.filename,
    });
    if(univData) res.status(200).send({
      message: "University Created Successfully"
    });
    else res.status(400).send({
      message: "Unable to create university"});

  } catch (error) {
    console.log("fail to submit data");
  }
};

export const UpdateUniversity = async (req, res) => {
  try {
    const univData=await Universitymodel.findByIdAndUpdate ({
        _id: req.body.id
    },{
         name: req.body.name,
         image: req?.file?.filename,
    });
    if(univData) res.status(200).send({
      message: "University update !!!"
    });
    else res.status(400).send({
      message: " unable university update !!!"});

  } catch (error) {
    console.log("fail to submit data");
  }
};
    
export const deleteUniversity = async (req, res) => {
  try {
    const univData=await Universitymodel.deleteOne({
        _id: req.body.id});
    if(univData) res.status(200).send({
      message: "University delete !!!"
    });
    else res.status(400).send({
      message: " unable university delete !!!"});

  } catch (error) {
    console.log("fail to submit data");
  }
};
    

export const getUniversity = async (req, res) => {
  try {
    const univData=await Universitymodel.find();

    res.status(200).send({univData})
  } catch (error) {
    console.log("fail to submit data");
  }
};

            