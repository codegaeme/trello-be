import { slugify } from "~/utils/formatter"
import { columnModel } from "~/models/columnModel"
import { APIs_V1 } from "~/routes/v1"
import ApiError from "~/middlewares/ApiError"
import { StatusCodes } from "http-status-codes"
import { cloneDeep } from "lodash"
import { boardModel } from "~/models/boardModel"
import { cardModel } from "~/models/cardModel"

const createNew = async (reqBody) => {
    try {
        const newColumn = {
            ...reqBody,

        }



        const createdColumn = await columnModel.createNew(newColumn)
        // console.log(createdColumn);

        const getNewColumn = await columnModel.findOneById(createdColumn.insertedId)
        if (getNewColumn) {
            getNewColumn.card = []


            await boardModel.pushColumnOrderIds(getNewColumn)
        }

        return getNewColumn

    } catch (error) {
        throw error
    }
}
const update = async (id, data) => {
    try {
        const updateData = {
            ...data,
            updateAt: Date.now()
        }
        const updatedData = await columnModel.update(id, updateData)
        return updatedData

    } catch (error) {
        throw error
    }
}
const deleteItem = async (id) => {
    try {
        const column = await columnModel.findOneById(id)

        if (!column) {
            throw new ApiError(StatusCodes.NOT_FOUND,'Column is not found')
        }
        await columnModel.deleteModel(id)

        await cardModel.deleteManyCardModel(id)

        await boardModel.pullColumnOrderIds(column)
        return {
            deleteResult: 'Delete successfully'
        }

    } catch (error) {
        throw error
    }
}
export const columnService = {
    createNew,
    update, deleteItem
}