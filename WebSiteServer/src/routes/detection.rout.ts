import express from "express";

import { getAllDetectionsByfile } from "../controllers/detection.controller";

const detectionRouter = express.Router();

detectionRouter.get("/getDetectionsById/:camId", getAllDetectionsByfile);


export default detectionRouter;
