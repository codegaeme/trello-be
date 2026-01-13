import { StatusCodes } from "http-status-codes";
import express from "express";
import { boardRoutes } from "./boardRoutes";

const Router = express.Router()

Router.get('/status', (req, res) => {
    res.status(StatusCodes.OK).json({message:'Apis V1'})
   
})
Router.use('/boards',boardRoutes)
export const APIs_V1 = Router