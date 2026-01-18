import { slugify } from "~/utils/formatter"
import { columnModel } from "~/models/columnModel"
import { APIs_V1 } from "~/routes/v1"
import ApiError from "~/middlewares/ApiError"
import { StatusCodes } from "http-status-codes"
import { cloneDeep } from "lodash"
import { boardModel } from "~/models/boardModel"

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

export const columnService = {
    createNew,
   
}