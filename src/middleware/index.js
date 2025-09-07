import express from "express";
import "./winstone.js";
import route from "../routes/index.js";
const appMiddleware = express();

appMiddleware.use(express.json());
appMiddleware.use(route);

export default appMiddleware;