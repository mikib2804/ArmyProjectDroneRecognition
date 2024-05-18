require('dotenv').config();
import express, { Express } from "express";
import cors from "cors";


import routes from "./src/routes/index";
import connectDB from "./src/DB/MongoDBConnection";
import { setupSocketRoutes } from "./src/routes/socket.rout";
const app: Express = express();
const port = process.env.PORT;

app.use(cors());

// app.use(bodyParser.urlencoded({ extended: false }));
// app.use(bodyParser.json());

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));
app.use(routes);
var bodyParser = require('body-parser');
app.use(bodyParser.json({limit: '50mb'}));
app.use(bodyParser.urlencoded({limit: '50mb', extended: true, parameterLimit: 1000000}));
connectDB()
  .then(() => {
    const server= app.listen(port, () => {
      console.log(`\
      __  _________                 _           _   
     |  \\/  || ___ \\               (_)         | |  
     | .  . || |_/ /_ __  _ __ ___  _  ___  ___| |_ 
     | |\\/| || ___ \\ '_ \\| '__/ _ \\| |/ _ \\/ __| __|
     | |  | || |_/ / |_) | | | (_) | |  __/ (__| |_ 
     \\_|  |_/\____/| .__/|_|  \\___/| |\\___|\\___|\\__|
                   | |            _/ |              
                   |_|           |__/               `);
      console.log(`Server is running on port ${port}`);
    });
    const io = require("socket.io")(server, {
      cors: {
        origin: "*",
      },
    });

    setupSocketRoutes(app, io);
  })
  .catch((error) => {
    console.error("Error connecting to MongoDB:", error);
  });
