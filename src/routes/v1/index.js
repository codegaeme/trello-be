import { StatusCodes } from "http-status-codes";
import express from "express";
import { boardRoutes } from "./boardRoutes";
import { columnRoutes } from "./columnRoutes";
import { cardRoutes } from "./cardRoutes";
import { userRoutes } from "./userRoutes";

const Router = express.Router()

Router.get('/status', (req, res) => {
    res.status(StatusCodes.OK).json({message:'Apis V1'})
   
})
Router.use('/boards',boardRoutes)
Router.use('/columns',columnRoutes)
Router.use('/cards',cardRoutes)
Router.use('/users',userRoutes)
export const APIs_V1 = Router