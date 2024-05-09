import express, { Request, Response } from "express";
const { ObjectId } = require('mongodb');
import { ObjectId } from "mongoose";
import {ITrack, TrackModel}from "../models/Tracking"
import { ClientModel, IClient } from "../models/Client";
import { FileModel, IFile } from "../models/FileM";
import { log } from "console";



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
    const allDetctions = await TrackModel.find({ videoId: req.params.camId.toString()}).limit(30);//limits the get data to only top 30
    console.log(allDetctions);
    return res.status(200).send(allDetctions);
  }
  //this function givs all the top 10 detection by each camera by user
  export const getAllDetectionsByUser = async (req: Request, res: Response) => {
    const userId: string = req.params.userId;
    // const clients: IClient[] = await ClientModel.find({_id: userId}).populate('fileHistory');
    const allFileDetections:ITrack[]=[];
    try {
    const files= await ClientModel.find({_id: userId}).populate<{fileHistory:IFile[]}>('fileHistory');
    console.log('files',files[0].fileHistory);
    await new Promise(() => files[0].fileHistory.map(async (file:IFile,index:number)=>{
      const detections = await FileModel.find({_id: file._id})
      .populate<{DtectionsHistory:ITrack[]}>({ path: 'DtectionsHistory', options: { limit: 10 } });  
      // const detections= await FileModel.find({_id: file._id}).populate<{DtectionsHistory:ITrack[]}>('DtectionsHistory');
      console.log('detections amount',detections[index].DtectionsHistory.length);
      detections[index].DtectionsHistory.map((detection:ITrack)=>{
        // console.log('the detection',detection);
        allFileDetections.push(detection);
      })  
    }))
    console.log('yo');
    
    console.log('amount of detection',allFileDetections.length);
    
    return res.status(200).send(allFileDetections);
  } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Internal Server Error' });
      }
  };
  