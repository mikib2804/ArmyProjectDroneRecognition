import express from "express";
import multer from "multer";
import {
  getClients,
  createClient,
  updateClient,
  deleteClient,
  checkIfIsIn,
  updateClientRole,
  updateClientProfileImage,
  getUserprofileImage,
} from "../controllers/client.controller";

const clientRouter = express.Router();


const storage =multer.diskStorage({
    destination:function(req, res,cb){
        return cb(null,"./uploads");
    },
    filename:function(req,file,cb){
        return cb(null,`${file.originalname}`);
    }
});
const upload=multer({storage})
clientRouter.use(express.json({limit: '1gb'}));
clientRouter.get("/", getClients);
clientRouter.post("/addNew", createClient);
clientRouter.post("/isIn", checkIfIsIn);
clientRouter.put("/:id", updateClient);
clientRouter.put("/updateClientRole/:id", updateClientRole);
clientRouter.put("/updateClientProfileImage/:id",upload.single('image'),  updateClientProfileImage);
clientRouter.delete("/removeUser/:id", deleteClient);
clientRouter.get("/getUserprofileImage/:id", getUserprofileImage);

export default clientRouter;
