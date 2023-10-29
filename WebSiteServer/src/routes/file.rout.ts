import express from "express";
import bodyParser from "body-parser";
import { fileToUpload} from "../controllers/file.controller";
import fileUpload from 'express-fileupload';
import multer from "multer";
const fileR = express.Router();
const storage =multer.diskStorage({
    destination:function(req, res,cb){
        return cb(null,"./uploads");
    },
    filename:function(req,file,cb){
        return cb(null,`${Date.now()}_${file.originalname}`);
    }
});
const upload=multer({storage})
fileR.use(express.json({limit: '1gb'}));
  
// fileR.post("/fileAdd", fileToUpload);
fileR.post('/upload', upload.single('file'), fileToUpload);


// fileR.post('/upload', upload.single('file'), (req, res) => {
//     console.log(req.file, req.body)
//     res.json({ message: 'File uploaded successfully!' });
//   });
export default fileR;
