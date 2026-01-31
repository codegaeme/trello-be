
import Joi from 'joi'
import { EMAIL_RULE, EMAIL_RULE_MESSAGE, OBJECT_ID_RULE, OBJECT_ID_RULE_MESSAGE } from '~/utils/validators'
import { GET_DB } from "~/config/mongodb";
import { ObjectId } from 'mongodb';
const USER_ROLE = {
    CLIENT: 'client',
    ADMIN: 'admin'
}


const USER_COLLECTION_NAME = 'users'
const INVALID_UPDATE_FIELDS = ['_id', 'email', 'username', 'createdAt']
const USER_COLLECTION_SCHEMA = Joi.object({
    email: Joi.string().required().pattern(EMAIL_RULE).message(EMAIL_RULE_MESSAGE),
    password: Joi.string().required().min(8), // Nên thêm độ dài tối thiểu cho bảo mật
    username: Joi.string().required().trim().strict(),
    displayname: Joi.string().required().trim().strict(),

    // Dùng .allow(null) nếu bạn muốn chấp nhận giá trị null từ phía client gửi lên
    avatar: Joi.string().allow(null).default(null),

    role: Joi.string().valid(USER_ROLE.CLIENT, USER_ROLE.ADMIN).default(USER_ROLE.CLIENT),
    isActive: Joi.boolean().default(false),
    verifyToken: Joi.string().default(null)
})

const validateBeforeCreate = async (data) => {
    return await USER_COLLECTION_SCHEMA.validateAsync(data, { abortEarly: false })
}
const createNew = async (data) => {
    try {
        const validData = await validateBeforeCreate(data)

        const newUser = {
            ...validData,
        }
        
        const createdUser = await GET_DB().collection(USER_COLLECTION_NAME).insertOne(newUser)
        return createdUser
    } catch (error) {
        throw new Error(error)
    }
}
const findOneById = async (id) => {

    try {
        const result = await GET_DB().collection(USER_COLLECTION_NAME).findOne({
            _id: new ObjectId(id)
        })
        return result
    } catch (error) {
        throw new Error(error)
    }
}
const findOneByEmail = async (emailValue) => {

    try {
        const result = await GET_DB().collection(USER_COLLECTION_NAME).findOne({
            email: emailValue
        })
        return result
    } catch (error) {
        throw new Error(error)
    }
}
const update = async (id, updateData) => {
    try {


        Object.keys(updateData).forEach(key => {
            if (INVALID_UPDATE_FIELDS.includes(key)) {
                delete updateData[key]
            }
        });

        const result = await GET_DB().collection(USER_COLLECTION_NAME).findOneAndUpdate(
            {
                _id: new ObjectId(id)
            },
            { $set: updateData },
            {
                returnDocument: 'after'
            }

        )

        return result
    } catch (error) {
        throw new Error(error)
    }
}

export const userModel = {
    USER_COLLECTION_NAME,
    USER_COLLECTION_SCHEMA,
    createNew,
    findOneById,
    validateBeforeCreate,
    update,
    findOneByEmail

}