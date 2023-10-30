import express, { Request, Response, NextFunction } from 'express';const multer = require("multer");
const fs = require('fs');
const path = './uploads'
export const fileToUpload = async (req: Request, res: Response) => {
    try {
      console.log(req.file, req.body)
      if (!req.body) {
        return res.status(200).json({ message: "NotVideo" });
      }
      res.status(200).json({ message: "IsVideo" });
    } catch (err) {
      console.error(err);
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
  

