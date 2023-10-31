import express, { Request, Response, NextFunction } from 'express';const multer = require("multer");
import { ClientModel } from "../models/Client";
const FileM=require('../models/FileM');
const fs = require('fs');
const path = './uploads'

export const fileToUpload = async (req: Request, res: Response) => {
  const userGot = await ClientModel.find({ userName: req.body.message });
  console.log(`the id of the logged user is ${userGot[0]._id}`);
  
  if (!req.body) {
    return res.status(400).json({ message: "Missing required parameters" });
  }
  else{
    const userId = userGot[0]._id;
    const fileName = req.body.filename;
    const fileType = req.body.mimetype;
    const fileSize = req.body.size;
    const path=req.body.path
    const date = Date.now;
    try {
      console.log(req.file);
      console.log(req.body.message);
      if (!req.body) {
        return res.status(200).json({ message: "NotVideo" });
      }
      const newClient = new FileM({
        userId,
        fileName,
        fileType,
        fileSize,
        date,
      });
  
      // await newClient.save();
      res.status(200).json({ message: "IsVideo" });
    } catch (err) {
      console.error(err);
    }
  }
   
  };

  export const GetEditedFile = async (req: Request, res: Response) => {
    console.log(req.query)
    const fileName = req.query.fileName;
    console.log('Reading file:', `uploads/${fileName}`);
    fs.readFile(`uploads/${fileName}`, (err: any, file: any) => {
      if (err) {
        console.error('Error reading the file:', err);
        return res.status(500).send('Error reading the file');
      }
      console.log('File read successfully');
      res.setHeader('Content-Type', 'video/mp4');
      return res.status(200).send(file);
    });
  };
  
  

