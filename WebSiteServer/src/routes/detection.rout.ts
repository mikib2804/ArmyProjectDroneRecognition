import express from "express";

import { getAllDetectionsByUser, getAllDetectionsByfile } from "../controllers/detection.controller";

const detectionRouter = express.Router();

detectionRouter.get("/getDetectionsById/:camId", getAllDetectionsByfile);
detectionRouter.get("/getAllDetectionsByUser/:userId", getAllDetectionsByUser);

export default detectionRouter;
