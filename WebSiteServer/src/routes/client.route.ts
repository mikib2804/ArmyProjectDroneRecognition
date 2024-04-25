import express from "express";

import {
  getClients,
  createClient,
  updateClient,
  deleteClient,
  checkIfIsIn,
} from "../controllers/client.controller";

const clientRouter = express.Router();

clientRouter.get("/", getClients);
clientRouter.post("/addNew", createClient);
clientRouter.post("/isIn", checkIfIsIn);
clientRouter.put("/:id", updateClient);
clientRouter.delete("/removeUser/:id", deleteClient);

export default clientRouter;
