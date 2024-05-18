require('dotenv').config();
import express, { Express } from "express";
import cors from "cors";
import { Request, Response, NextFunction } from 'express';

const { createProxyMiddleware } = require('http-proxy-middleware');
const app = express();
const port = process.env.PORT;
app.use(cors({ credentials: true, origin: ['http://localhost:5173','http://127.0.0.1:5173'] }));

// const proxyNode_Js_ApI = createProxyMiddleware(
//   // '/api',
//   {
//     url:'/api',
//   target: 'http://127.0.0.1:8000',
//   logLevel: 'debug',
//   changeOrigin: true,
//   pathRewrite: {
//     [`^/api`]: "", // Remove /api from the request path
//   },
// });
// const proxyPython_API = createProxyMiddleware(
//   // '/pyApi',
//   {
//     url: '/pyGetWay',
//   target: 'http://127.0.0.1:5000',
//   logLevel: 'debug',
//   changeOrigin: true,
//   pathRewrite: {
//     [`^/pyGetWay`]: "", // Remove /api from the request path
//   },
// });
const proxyBothServers = createProxyMiddleware(
  {
    target: "http://localhost",
  router:{
    "/api":'http://127.0.0.1:8000',
    "/pyGetWay":'http://127.0.0.1:5000'},
  logLevel: 'debug',
  changeOrigin: true,
  pathRewrite: {
    [`^/api`]: "", // Remove /api from the request path
    [`^/pyGetWay`]: "", // Remove /api from the request path
  },
});
app.use(proxyBothServers);  
// app.use(express.json());
app.listen(port, () => {
  console.log(`\
 __  _________                 _           _   
|  \\/  || ___ \\               (_)         | |  
| .  . || |_/ /_ __  _ __ ___  _  ___  ___| |_ 
| |\\/| || ___ \\ '_ \\| '__/ _ \\| |/ _ \\/ __| __|
| |  | || |_/ / |_) | | | (_) | |  __/ (__| |_ 
\\_|  |_/\____/| .__/|_|  \\___/| |\\___|\\___|\\__|
              | |            _/ |              
              |_|           |__/               `);
  console.log(`GATEWAY listening on port ${port}`);
});