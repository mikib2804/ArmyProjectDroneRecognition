// socketRoutes.ts
import { Express } from "express";
import { Server, Socket } from "socket.io";
import { socketController } from "../controllers/socket.controller";

export const setupSocketRoutes = (app: Express, io: Server) => {
  io.on("connection", (socket: Socket) => {
    console.log("Connected & Socket Id is ", socket.id);
    socket.emit("Data", "first emit");

    app.use("/temperature", (req, res) => {
      socket.emit("Temperature", req.body.temp);
      res.sendStatus(200);
    });

    socket.on("Realtime", (data) => {
      console.log(data);
    });
  });
};

