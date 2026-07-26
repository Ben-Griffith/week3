import express from "express";
import http from "node:http";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { routes } from "./routes/routes.js";

const APP = express();
const SITEROOT = path.dirname(fileURLToPath(import.meta.url));
const httpServer = http.createServer(APP);

APP.use(express.static(path.join(SITEROOT, "www")));
APP.use(express.json());

routes(APP, SITEROOT);

httpServer.listen(3000, ()=> {
    console.log("Server has started");
})

// const express = require('express');
// const http = require('http');

// const app = express();
// const server = http.createServer(app);

// app.use(express.static(__dirname + '/www'));

// const PORT = 3000;

// server.listen(PORT, () => {
//     console.log('My First Node.js Server!');
//     console.log(`Server listening on port ${PORT}`);
// });