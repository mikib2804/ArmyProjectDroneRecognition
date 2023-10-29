import express from "express";
import bodyParser from 'body-parser';
import clientRouter from "./client.route";
import fileR from "./file.rout"

const router = express();
router.use(express.json({ limit: '1gb' }));
const prefixRoute = "/zzz";
router.use(prefixRoute + "/clients", clientRouter);
router.use(prefixRoute + "/clients", fileR);
export default router;
