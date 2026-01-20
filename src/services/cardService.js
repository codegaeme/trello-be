import { slugify } from "~/utils/formatter"
import { cardModel } from "~/models/cardModel"
import { APIs_V1 } from "~/routes/v1"
import ApiError from "~/middlewares/ApiError"
import { StatusCodes } from "http-status-codes"
import { cloneDeep } from "lodash"
import { columnModel } from "~/models/columnModel"

const createNew = async (reqBody) => {
    try {
        const newCard = {
            ...reqBody,

        }

        const createdCard = await cardModel.createNew(newCard)


        const getNewCard = await cardModel.findOneById(createdCard.insertedId)

        if (getNewCard) {
            getNewCard.card = []
            await columnModel.pushCardOrderIds(getNewCard)
        }
        return getNewCard

    } catch (error) {
        throw error
    }
}

export const cardService = {
    createNew,

}