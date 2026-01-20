
import express from "express";
import { columnValidation } from "~/validations/columnValidation";
import { columnController } from "~/controllers/columnController";

const Router = express.Router()

Router.route('/')
    .get((req, res) => {
        res.status(StatusCodes.OK).json({ message: 'get' })
    })
    .post(columnValidation.createNew, columnController.createNew)


Router.route('/:id')
   
    .put(columnValidation.update, columnController.update)
    .delete(columnValidation.deleteItem, columnController.deleteItem)

export const columnRoutes = Router