import express from "express";

import {
    getmap,
    getIAF_Bases,
    getBasesZindexByame,
} from "../controllers/map.controller";

const mapRouter = express.Router();

mapRouter.get("/mapData/:z/:y/:x.png", getmap);
mapRouter.get("/baseData", getIAF_Bases);
mapRouter.get("/mapZindex", getBasesZindexByame);
export default mapRouter;