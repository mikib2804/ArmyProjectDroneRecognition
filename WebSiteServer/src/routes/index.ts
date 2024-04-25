import express from "express";
import bodyParser from 'body-parser';
import clientRouter from "./client.route";
import fileR from "./file.rout"
import mapRouter from "./map.route"
import detectionRouter from "./detection.rout";

const router = express();
router.use(express.json({ limit: '1gb' }));
const prefixRoute = "/zzz";
router.use(prefixRoute + "/clients", clientRouter);
router.use(prefixRoute + "/clients", fileR);
router.use(prefixRoute + "/clients", mapRouter);
router.use(prefixRoute+"/clients",detectionRouter)
export default router;
