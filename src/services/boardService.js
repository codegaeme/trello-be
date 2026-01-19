import { slugify } from "~/utils/formatter"
import { boardModel } from "~/models/boardModel"
import { APIs_V1 } from "~/routes/v1"
import ApiError from "~/middlewares/ApiError"
import { StatusCodes } from "http-status-codes"
import { cloneDeep, update } from "lodash"
import { date } from "joi"

const createNew = async (reqBody) => {
    try {
        const newBoard = {
            ...reqBody,
            slug: slugify(reqBody.title)
        }

        const createdBoard = await boardModel.createNew(newBoard)
        // console.log(createdBoard);

        const getNewBoard = await boardModel.findOneById(createdBoard.insertedId)


        return getNewBoard

    } catch (error) {
        throw error
    }
}
const getDetail = async (id) => {
    try {

        const board = await boardModel.getDetail(id)

        if (!board) {
            throw new ApiError(StatusCodes.NOT_FOUND, 'Board is not found')
        }

        const resBoard = cloneDeep(board)

        resBoard.columns.forEach(column => {
            column.cards = resBoard.cards.filter(card => card.columnId.equals(column._id));

            // resBoard.cards.filter(card => card.columnId.equals(column._id)) <=> resBoard.cards.filter(card => card.columnId.toString() === column._id.toString()))

        })

        delete resBoard.cards

        return resBoard

    } catch (error) {
        throw error
    }
}
const moveColumn = async (id,req) => {
    try {
        const updateData = {
            ...req,
            updateAt:Date.now()
        }
        const updatedData = await boardModel.update(id,req)
        return updatedData

    } catch (error) {
        throw error
    }
}
export const boardService = {
    createNew,
    getDetail,
    moveColumn
}