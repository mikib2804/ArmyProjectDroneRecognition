import express, { Request, Response } from "express";
const { ObjectId } = require('mongodb');
import { ObjectId } from "mongoose";
import {TrackModel}from "../models/Tracking"



// export const getAllDetectionsByfile = async (req: Request, res: Response) => {
//     try {
//         console.log(typeof req.params.camId);
//         const allFiles = await TrackModel.find({videoId:new ObjectId("65e7618ea6f22a8c995f282f")})
//         // const allFiles = await TrackModel.find({ videoId: ObjectId(req.params.camId) });
//         console.log(allFiles);
        
//         // Further processing
//         res.status(200).json(allFiles);
//       } catch (error) {
//         console.error(error);
//         res.status(500).json({ error: 'Internal Server Error' });
//       }
//   }
  export const getAllDetectionsByfile = async (req: Request, res: Response) => {
    console.log(req.params.camId);
    const allDetctions = await TrackModel.find({ videoId: req.params.camId.toString()});
    console.log(allDetctions);
    return res.status(200).send(allDetctions);
  }