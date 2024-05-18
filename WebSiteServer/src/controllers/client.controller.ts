import express, { Request, Response } from "express";
import { IClient, ClientModel } from "../models/Client";
const mongoose = require('mongoose');
import { ObjectId } from "mongoose";
import { equal } from "assert";
import sharp from 'sharp';
import fs from 'fs';
const bcrypt = require('bcrypt');

async function comparePassword(password:string, hashedPassword:string) {
  try {
      const match = await bcrypt.compare(password, hashedPassword);
      return match;
  } catch (error) {
      throw error;
  }
}
export const checkIfIsIn = async (req: Request, res: Response) => {
  const { userName, password } = req.body;
  if (!userName || !password) {
    return res.status(400).json({ message: "Missing required parameters" });
  }
  const userFound=await ClientModel.findOne({ userName })
  console.log('user id',userFound?._id);
  
  if(userFound){
    if(await comparePassword(password, userFound.password)){
      console.log("found user already In");
      return  res.status(200).json({ message: "foundUser",userId:userFound._id,userRole:userFound.userRole});
    }
    else{
      return res.status(200).json({ message: "NoUserfound" });
    }
  }
  else{
    return res.status(200).json({ message: "NoUserfound" });
  }
  
}
export const getClients = async (req: Request, res: Response) => {
  try {
    const clients = await ClientModel.find({});

    if (!clients.length) {
      return res.status(200).json({ message: "Not found any clients" });
    }

    res.status(200).json(clients);
  } catch (err) {
    console.error(err);
  }
};
async function hashPassword(password:string) {
  const saltRounds = 10
  try {
      const salt = await bcrypt.genSalt(saltRounds);
      const hash = await bcrypt.hash(password, salt);
      return hash;
  } catch (error) {
      throw error;
  }
}
export const createClient = async (req: Request, res: Response) => {
  console.log(req.body.userName);
  let { userName, password } = req.body;
  if (!userName || !password) {
    return res.status(400).json({ message: "Missing required parameters" });
  }
  const SameAcountNameUsers=await ClientModel.find({ userName })
  if(SameAcountNameUsers){
    SameAcountNameUsers.map(async (user:IClient,index:Number)=>{
      if(await hashPassword(user.password)==password){
        console.log("err");
        return res.json("alreadyIn");
      }
    })

  }
  const hashedPassword=await hashPassword(password);
  password=hashedPassword
  console.log(typeof hashedPassword);
  
  try {
    const newClient = new ClientModel({
      userName,
      password,
    });

    await newClient.save();
    console.log(newClient);
    
    res.status(201).json(newClient);
  } catch (error) {
    res.status(500).json({ error });
  }
};

export const updateClient = async (req: Request, res: Response) => {
  console.log("hERE");

  const clientID = req.params.id;
  const { userName, password } = req.body;

  if (!userName  || !password) {
    return res.status(400).json({ message: "Missing required parameters" });
  }

  try {
    const updatedClientData = {
      userName,
      password,
    };

    const updatedClient = await ClientModel.findByIdAndUpdate(
      clientID,
      updatedClientData
    );

    res.status(201).json(updatedClient);
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};

export const deleteClient = (req: Request, res: Response) => {
  const clientID = req.params.id;

  try {
    ClientModel.findByIdAndRemove(clientID).then((data) => {
      if (!data) {
        res.status(404).send({
          message: `Cannot delete Tutorial with id=${clientID}`,
        });
      } else {
        res.status(200).json({
          message: "Client was deleted successfully!",
        });
      }
    });
  } catch (error) {
    res.status(500).json({ error: "Internal server error" });
  }
};
export const updateClientRole = async (req: Request, res: Response) => {
  const clientID = req.params.id;
  const newUserRole = req.params.newRole;
  try {
    const updatedClient = await ClientModel.findByIdAndUpdate(clientID, { userRole: newUserRole })
    res.status(200).json(updatedClient);
  } catch (error) {
    res.status(500).json({ error: "Internal server error user dont updated" });
  }
}

export const updateClientProfileImage = async (req: Request, res: Response) => {
  console.log('hellohello');
  
  const clientID = req.params.id;
  console.log('the id is ', clientID);
  
  const file = req.file;
  console.log(req.file);
  
  try {
    if (req.file) {
      const imageBuffer = fs.readFileSync(req.file.path);
      console.log('imageBuffer', imageBuffer);
      const updatedClient = await ClientModel.findByIdAndUpdate(
        clientID,
        { profileImage: imageBuffer },
        { new: true }
      );
      
      if (updatedClient) {
        // Remove the temporary file after updating the client
        fs.unlinkSync(req.file.path);
        res.status(200).json(updatedClient);
      } else {
        res.status(404).json({ error: "Client not found" });
      }
    } else {
      res.status(400).json({ error: "No file uploaded" });
    }
  } catch (error) {
    console.error('Error updating client profile image:', error);
    res.status(500).json({ error: "Internal server error, failed to update profile image" });
  }
};
export const getUserprofileImage = async (req: Request, res: Response) => {
  const clientID = req.params.id;
  try {
    const clientsImage = await ClientModel.findById(clientID, { profileImage: 1, _id: 0 });
    res.status(200).json(clientsImage);
  } catch (error) {
    res.status(500).json({ error: "Internal server error user dont updated" });
  }
}