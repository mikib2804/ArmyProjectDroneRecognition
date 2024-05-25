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
//         // const allFiles = await TrackModel.find({videoId:new ObjectId("65e7618ea6f22a8c995f282f")})
//         const allFiles = await TrackModel.find({ videoId: ObjectId(req.params.camId) });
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
    // const allDetctions = await TrackModel.find({ videoId: req.params.camId.toString()}).limit(10);//limits the get data to only top 30
    const allDetctions = await TrackModel.find({ videoId: req.params.camId.toString() })
                                      .select('-buffer')
                                      .limit(10);
    console.log(allDetctions);
    return res.status(200).send(allDetctions);
  }
  //this function givs all the top 10 detection by each camera by user
  // export const getAllDetectionsByUser = async (req: Request, res: Response) => {
  //   const userId: string = req.params.userId;
  //   console.log('hello');
    
  //   // const clients: IClient[] = await ClientModel.find({_id: userId}).populate('fileHistory');
  //   const allFileDetections:ITrack[]=[];
  //   try {
  //   const files= await ClientModel.find({_id: userId}).populate<{fileHistory:IFile[]}>('fileHistory');
  //   console.log('files',files[0].fileHistory);
  //   await new Promise(() => files[0].fileHistory.map(async (file:IFile,index:number)=>{
  //     const detections = await FileModel.find({_id: file._id})
  //     .populate<{DtectionsHistory:ITrack[]}>({ path: 'DtectionsHistory', options: { limit: 10 }});  
  //     // const detections= await FileModel.find({_id: file._id}).populate<{DtectionsHistory:ITrack[]}>('DtectionsHistory');
  //     console.log('detections amount',detections[index].DtectionsHistory);
  //     if(detections[index].DtectionsHistory.length>0){
  //       detections[index].DtectionsHistory.map((detection:ITrack)=>{
  //         console.log('the detection',detection._id);
  //         // detection.buffer=Buffer.alloc(0);
  //         allFileDetections.push(detection);
  //       })  
        
  //     }
  //      console.log('amount of detection',allFileDetections.length);
  //       return res.status(200).send(allFileDetections);
  //   }))
  // } catch (error) {
  //       console.error(error);
  //       res.status(500).json({ error: 'Internal Server Error' });
  //     }
  // };
  export const getAllDetectionsByUser = async (req: Request, res: Response) => {
    const userId: string = req.params.userId;
    console.log('hello');
  
    try {
      const files = await ClientModel.find({ _id: userId }).populate<{ fileHistory: IFile[] }>('fileHistory');
      if (!files.length) {
        return res.status(404).json({ message: 'User not found' });
      }
      
      console.log('files', files[0].fileHistory);
  
      const allFileDetections: ITrack[] = [];
  
      await Promise.all(files[0].fileHistory.map(async (file: IFile) => {
        const detections = await FileModel.find({ _id: file._id })
          .populate<{ DtectionsHistory: ITrack[] }>({ path: 'DtectionsHistory', options: { limit: 10 } });
  
        if (detections.length > 0 && detections[0].DtectionsHistory.length > 0) {
          detections[0].DtectionsHistory.forEach((detection: ITrack) => {
            console.log('the detection', detection._id);
            // detection.buffer = Buffer.alloc(0);
            allFileDetections.push(detection);
          });
        }
      }));
  
      console.log('amount of detection', allFileDetections.length);
      return res.status(200).send(allFileDetections);
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: 'Internal Server Error' });
    }
  };