import express, { Request, Response, NextFunction } from 'express';
const multer = require("multer");
import { ClientModel } from "../models/Client";
import {FileModel} from "../models/FileM";
const fs = require('fs');
const path = './uploads';
const currentTimestamp = Date.now();

const convertTime=()=>{
  const date = new Date(currentTimestamp);
  return`${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:${String(date.getSeconds()).padStart(2, '0')}`;
}

export const fileToUpload = async (req: Request, res: Response) => {
  const userGot = await ClientModel.find({ userName: req.body.message });
  console.log(`the id of the logged user is ${userGot[0]._id}`);
  
  if (!req.body) {
    return res.status(400).json({ message: "Missing required parameters" });
  }
  else{
    if(req.file){
      const userId = userGot[0]._id;
      const fileName = req.file.fieldname;
      const fileType = req.file.mimetype;
      const fileSize = req.file.size;
      const pathF = req.file.path;
      const date = convertTime();
      // console.log(`UserID: ${userId}, FileName: ${fileName}, FileType: ${fileType}, FileSize: ${fileSize}, Path: ${pathF}, Date: ${date}`);
      try {
        // console.log(req.file);
        // console.log(req.body.message);
        if (!req.body) {
          return res.status(200).json({ message: "NotVideo" });
        }
        const newFile = new FileModel({
          userId,
          fileName,
          fileType,
          pathF,
          fileSize,
          date,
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
          res.status(200).json({ message: "IsVideo" });
        } catch (err) {
          console.error(err);
        }
      } catch (err) {
        console.error(err);
      }
    }
    
  }
  };



  // export const GetEditedFile = async (req: Request, res: Response) => {
  //   console.log(req.query)
  //   const fileName = req.query.fileName;
  //   console.log('Reading file:', `uploads/${fileName}`);
  //   fs.readFile(`uploads/${fileName}`, (err: any, file: any) => {
  //     if (err) {
  //       console.error('Error reading the file:', err);
  //       return res.status(500).send('Error reading the file');
  //     }
  //     console.log('File read successfully');
  //     res.setHeader('Content-Type', 'video/mp4');
  //     return res.status(200).send(file);
  //   });
  // };
  export const GetEditedFile = async (req: Request, res: Response) => {
    // console.log(typeof req.query.message)
    if(req.query.message){
      const fileName:string = req.query.message as string;
      if(fileName){
        let stringWithoutQuotes: string = fileName.replace(/^"(.*)"$/, '$1');
        console.log( stringWithoutQuotes);
        fs.readFile(`${stringWithoutQuotes}`, (err: any, file: any) => {
          if (err) {
            console.error('Error reading the file:', err);
            return res.status(500).send('Error reading the file');
          }
          console.log('File read successfully');
          res.setHeader('Content-Type', 'video/mp4');
          return res.status(200).send(file);
        });
      }
    }
    
    
    
  };
  
  
  
  
  export const GetSavedUderFiles = async (req: Request, res: Response) => {
    console.log(req.query.message);
    const userGot = await ClientModel.find({ userName: req.query.message});
    console.log(`the id of the logged user is ${userGot[0]._id}`);
    const dataFound = await FileModel.find({ userId: userGot[0]._id});
    // console.log(`user File Data ${dataFound}`);
    return res.status(200).send(dataFound);
  }
