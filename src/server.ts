import express from "express";
import helmet from "helmet";
import router from "./routes/index.js";
import { errorHandler, notFoundRequest } from "./routes/errorHandler.js";

const server = express();

server.use(helmet());
server.use(express.json());
server.use(express.urlencoded({ extended: true }));
server.use(express.static('public'));

server.use('/',router);
server.use(notFoundRequest);
server.use(errorHandler);

server.listen(3000, () => {
    console.log('Servidor ligado http://localhost:3000');
})