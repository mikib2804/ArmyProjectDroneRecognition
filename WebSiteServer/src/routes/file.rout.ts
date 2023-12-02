import express from "express";
import { GetEditedFile, GetSavedUderFiles, fileToUpload} from "../controllers/file.controller";
import multer from "multer";

const fileR = express.Router();
const storage =multer.diskStorage({
    destination:function(req, res,cb){
        // C:\misha\reactNodeJsWorks\ArmyProjectDroneRecognition\WebSiteServer\uploads
        return cb(null,"C:/misha/reactNodeJsWorks/ArmyProjectDroneRecognition/WebSiteServer/uploads");
    },
    filename:function(req,file,cb){
        return cb(null,`${Date.now()}_${file.originalname}`);
    }
});
const upload=multer({storage})
fileR.use(express.json({limit: '1gb'}));
fileR.get("/allFiles",GetSavedUderFiles)
fileR.get("/getEdited", GetEditedFile);
fileR.post('/upload', upload.single('file'), fileToUpload);
export default fileR;
