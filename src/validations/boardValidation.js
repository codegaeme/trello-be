import Joi from "joi";
import { StatusCodes } from "http-status-codes";
import ApiError from "~/middlewares/ApiError";
import { BOARD_TYPES } from "~/utils/constants";


const createNew = async (req, res, next) => {
    const correctCondition = Joi.object({
        title: Joi.string().required().min(3).max(50).trim().strict(),
        description: Joi.string().required().min(3).max(256).trim().strict(),
        type: Joi.string()
            .valid(...Object.values(BOARD_TYPES))
            .required(),

    })

    try {
        await correctCondition.validateAsync(req.body, { abortEarly: false })
        next()
    } catch (error) {
        const errorMessage = new Error(error).message
        const customError = new ApiError(StatusCodes.UNPROCESSABLE_ENTITY, errorMessage)
        next(customError)

    }

}
const update = async (req, res, next) => {
    const correctCondition = Joi.object({
        title: Joi.string().min(3).max(50).trim().strict(),
        description: Joi.string().min(3).max(256).trim().strict(),
        type: Joi.string()
            .valid(...Object.values(BOARD_TYPES))
        ,

    })
    try {
        await correctCondition.validateAsync(req.body, { abortEarly: false ,allowUnknown:true})
        next()
    } catch (error) {
        const errorMessage = new Error(error).message
        const customError = new ApiError(StatusCodes.UNPROCESSABLE_ENTITY, errorMessage)
        next(customError)

    }
}

export const boardValidation = {
    createNew,
    update
}