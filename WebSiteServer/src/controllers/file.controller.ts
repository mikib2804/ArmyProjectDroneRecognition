import express, { Request, Response, NextFunction } from 'express';const multer = require("multer");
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