
import express from "express";
import { columnValidation } from "~/validations/columnValidation";
import { columnController } from "~/controllers/columnController";

const Router = express.Router()

Router.route('/')
    .get((req, res) => {
        res.status(StatusCodes.OK).json({ message: 'get' })
    })
    .post(columnValidation.createNew, columnController.createNew)



export const columnRoutes = Router