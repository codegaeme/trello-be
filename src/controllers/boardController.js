import { StatusCodes } from "http-status-codes";
import { boardService } from "~/services/boardService";

const createNew = async (req, res, next) => {


    try {
        const createBoard = await boardService.createNew(req.body)
        res.status(StatusCodes.CREATED).json(createBoard)
    } catch (error) {
        next(error)
    }

}

const getDetail = async (req, res, next) => {
    try {

        const boardId = req.params.id
        const board = await boardService.getDetail(boardId)
        res.status(StatusCodes.OK).json(board)

    } catch (error) {
        next(error)
    }

}
const update = async (req, res, next) => {
    try {
        
        const boardId = req.params.id
        console.log('boardId.body',boardId);
        const boardUP = await boardService.moveColumn(boardId, req.body)
        res.status(StatusCodes.OK).json(boardUP)

    } catch (error) {
        next(error)
    }

}
const moveCardDifferentColumn = async (req, res, next) => {
    try {
        
      
        const result = await boardService.moveCardDifferentColumn(req.body)
        res.status(StatusCodes.OK).json(result)

    } catch (error) {
        next(error)
    }

}

export const boardController = {
    createNew,
    getDetail,
    update,
    moveCardDifferentColumn
}        