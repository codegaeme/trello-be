import { StatusCodes } from "http-status-codes";
import express from "express";
import { boardValidation } from "~/validations/boardValidation";
import { boardController } from "~/controllers/boardController";
import { authMiddleware } from "~/middlewares/authMiddleware";


const Router = express.Router()

Router.route('/')
    .get(authMiddleware.isAuthorized, (req, res) => {
        res.status(StatusCodes.OK).json({ message: 'get' })
    })
    .post(authMiddleware.isAuthorized, boardValidation.createNew, boardController.createNew)

Router.route('/:id')
    .get(authMiddleware.isAuthorized, boardController.getDetail)
    .put(authMiddleware.isAuthorized, boardValidation.update, boardController.update)

Router.route('/supports/moving_card')
    .put(authMiddleware.isAuthorized, boardValidation.moveCardDifferentColumn, boardController.moveCardDifferentColumn)

export const boardRoutes = Router