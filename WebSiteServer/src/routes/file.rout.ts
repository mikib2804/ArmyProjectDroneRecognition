import express from "express";
import bodyParser from "body-parser";
import { fileUpload } from "../controllers/file.controller";
const multer = require("multer");
const upload = multer({ dest: "uploads/" });
const fileR = express.Router();
fileR.use(express.json({limit: '1gb'}));

fileR.post("/fileAdd", fileUpload);

export default fileR;
