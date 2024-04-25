import express from "express";
import { GetEditedFile, GetSavedUderFiles, GetUserFiles, fileToUpload, removeFileFromMongo} from "../controllers/file.controller";
import multer from "multer";

const fileR = express.Router();
const storage =multer.diskStorage({
    destination:function(req, res,cb){
        return cb(null,"./uploads");
    },
    filename:function(req,file,cb){
        return cb(null,`${file.originalname}`);
    }
});
const upload=multer({storage})
fileR.use(express.json({limit: '1gb'}));
fileR.get("/allFiles",GetSavedUderFiles);
fileR.get("/getEdited", GetEditedFile);
fileR.delete("/removeFile/:fileId", removeFileFromMongo);
fileR.post('/upload', upload.single('file'), fileToUpload);
fileR.get("/userFiles/:userId",GetUserFiles);
export default fileR;
