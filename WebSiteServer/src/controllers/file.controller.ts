import express, { Request, Response } from "express";
const multer = require("multer");
const upload = multer({ dest: "uploads/" });


export const fileUpload = async (req: Request, res: Response) => {
    try {
        console.log("working ",req);
        
      if (!req.body) {
        return res.status(200).json({ message: "NotVideo" });
      }
      res.status(200).json({ message: "IsVideo" });
    } catch (err) {
      console.error(err);
    }
  };