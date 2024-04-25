import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import { IAF_Data_Model } from "../models/IAF_Data";
const fs = require('fs');

const tilesDir:string=path.join(__dirname, "tiles");
export const getmap = async (req: Request, res: Response) => {
    try {
        console.log(req.params);
        var {z,x,y}=req.params;
        const tilePath=path.join(tilesDir,z,y,`${x}.png`)
        console.log(tilePath);
        if(fs.existsSync(tilePath)){
            res.status(200).sendFile(tilePath,()=>{});
        }else{
            res.status(400).json({message:'noFileFound'});
        }
    } catch (err) {console.error(err);}
};

export const getIAF_Bases = async (req: Request, res: Response) => {
    const bases = await IAF_Data_Model.find({});
    if (!bases.length) {
      return res.status(200).json({ message: "Not found any clients" });
    }
    res.status(200).json(bases);
}
export const getBasesZindexByame = async (req: Request, res: Response) => {
    // console.log(req.query.message);
    const baseInfo = await IAF_Data_Model.find({ value: req.query.message});
    // console.log(`user File Data ${dataFound}`);
    return res.status(200).send(baseInfo);
}