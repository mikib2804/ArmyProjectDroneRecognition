import express, { Request, Response, NextFunction } from 'express';
import { ClientModel } from "../models/Client";
import {FileModel} from "../models/FileM";
import {DtectionModel}from "../models/Dtections"
import {TrackModel}from "../models/Tracking"

const fs = require('fs');
const path = './uploads';
const currentTimestamp = Date.now();

const convertTime=()=>{
  const date = new Date(currentTimestamp);
  return`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:${String(date.getSeconds()).padStart(2, '0')}`;
}

export const fileToUpload = async (req: Request, res: Response) => {
  console.log(req.body.baseName);
  console.log(req.body.cam_documentation);
  const userGot = await ClientModel.find({ userName: req.body.message });
  console.log(`the id of the logged user is ${userGot[0]._id}`);
  console.log(req.file);
  if (!req.body) {
    return res.status(400).json({ message: "Missing required parameters" });
  }
  else{
    if(req.file){
      const userId = userGot[0]._id;
      const fileName = req.file.fieldname;
      const fileType = req.file.mimetype;
      const fileSize = req.file.size;
      const videoName = req.file.originalname;
      const base= req.body.baseName;
      const documentation=req.body.cam_documentation;
      const pathF = req.file.path;
      const ready=false;
      const date = convertTime();
      // console.log(`UserID: ${userId}, FileName: ${fileName}, FileType: ${fileType}, FileSize: ${fileSize}, Path: ${pathF}, Date: ${date}`);
      try {
        // console.log(req.file);
        // console.log(req.body.message);
        if (!req.body) {
          return res.status(200).json({ message: "NotVideo" });
        }
        const newFile = new FileModel({
          userId: userId,
          fileName,
          fileType,
          videoName,
          pathF,
          base,
          documentation,
          fileSize,
          date,
          ready,
          
        });try {
          await newFile.save().then(e => {
              return ClientModel.findById(userId);
          })
          .then(Customer => {
              if (!Customer) {
                  throw new Error('Customer not found');
              }
              else{
                // console.log(newFile);
                Customer.fileHistory.push(newFile._id);
                  return Customer.save(); 
              }
          });
          res.status(200).json({ message: "IsVideo" ,fielMy:newFile});
        } catch (err) {
          console.error(err);
        }
      } catch (err) {
        console.error(err);
      }
    }
    
  }
  };




  export const GetEditedFile = async (req: Request, res: Response) => {
    // console.log(typeof req.query.message)
    if(req.query.message){
      if (typeof req.query.message === 'string') {
        const [receivedFileName, receivedFileId]: string[] = req.query.message.split(',');
        // console.log('the log',req.query.message);
        // const fileName:string = req.query.message as string;
        if(receivedFileName){
          console.log('found')
          let stringWithoutQuotes: string = receivedFileName.replace(/^"(.*)"$/, '$1');
          let idWithoutQuotes: string = receivedFileId.replace(/^"(.*)"$/, '$1');
          // console.log( stringWithoutQuotes);
          let editedFilePath=addEditedToFileName(stringWithoutQuotes)
          // getFileIfExists(`${editedFilePath}`);
          fs.readFile(`${editedFilePath}`, async (err: any, file: any) => {
            if (err) {
              console.error('Error reading the file:', err);
              return res.status(500).send('Error reading the file');
            }
            console.log('File read successfully');
            res.setHeader('Content-Type', 'video/mp4');
            // .select('-buffer')
            const result = await TrackModel.find({videoId:idWithoutQuotes}).exec();
            // const foundDocumentsArray = result.map((doc) => doc.toObject());
            // console.log('the data',foundDocumentsArray);
            var data = {
              "fileData": {
                  "file":file,
                  "droneData":  result
              }
              
          }; 
          console.log(data);
          // const query = { videoId: idWithoutQuotes };
          // const result = DtectionModel.find(query).exec();
          // console.log(idWithoutQuotes);
            return res.status(200).send(data);
          });
        }
      }

    }
  };
  

  const addEditedToFileName=(filePath:string)=> {
    const path = require('path');
    const parsedPath = path.parse(filePath);
    
    const editedFileName = `edited_${parsedPath.name}${parsedPath.ext}`;
    const editedFilePath = path.join(parsedPath.dir, editedFileName);
    
    return editedFilePath;
  }
  
  const getFileIfExists=(path:string, timeout=2000)=> {
    console.log('function started');
    const intervalObj = setInterval(function() {
        const file = path;
        const fileExists = fs.existsSync(file);
        console.log('Checking for: ', file);
        console.log('Exists: ', fileExists);
        if (fileExists) {
            clearInterval(intervalObj);
        }
    }, timeout);
};
  
  
  export const GetSavedUderFiles = async (req: Request, res: Response) => {
    console.log(req.query.message);
    const userGot = await ClientModel.find({ userName: req.query.message});
    console.log(`the id of the logged user is ${userGot[0]._id}`);
    const dataFound = await FileModel.find({ userId: userGot[0]._id});
    console.log(dataFound);
    // console.log(`user File Data ${dataFound}`);
    return res.status(200).send(dataFound);
  }


  export const removeFileFromMongo = async (req: Request, res: Response) => {
    console.log(req.params.fileId);
    const result = await FileModel.deleteOne({ _id: req.params.fileId});
    console.log(result);
    if (result.deletedCount === 1) {
      res.status(200).json({ message: 'Item deleted successfully' });
    } else {
      res.status(404).json({ message: 'Item not found' });
    }
  }

  export const GetUserFiles = async (req: Request, res: Response) => {
    console.log(req.params.userId);
    const allFiles = await FileModel.find({ userId: req.params.userId});
    console.log(allFiles);
    return res.status(200).send(allFiles);
  }

  