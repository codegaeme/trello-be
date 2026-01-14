import { slugify } from "~/utils/formatter"
import { boardModel } from "~/models/boardModel"
import { APIs_V1 } from "~/routes/v1"
import ApiError from "~/middlewares/ApiError"
import { StatusCodes } from "http-status-codes"

const createNew = async (reqBody) => {
    try {
        const newBoard = {
            ...reqBody,
            slug : slugify(reqBody.title)
        }

        const createdBoard = await boardModel.createNew(newBoard)
        // console.log(createdBoard);
        
        const getNewBoard =await boardModel.findOneById(createdBoard.insertedId)
        

        return getNewBoard
      
    } catch (error) {
        throw error
    }
}
const getDetail = async (id) => {
    try {
      
        const board =await boardModel.getDetail(id)
        
        if (!board) {
            throw new ApiError(StatusCodes.NOT_FOUND,'Board is not found')
        }
        
        return board
      
    } catch (error) {
        throw error
    }
}
export const boardService = {
    createNew,
    getDetail
}