import { StatusCodes } from "http-status-codes"
import ApiError from "~/middlewares/ApiError"
import { userModel } from "~/models/userModel"
import bcryptjs from 'bcryptjs'
import { v4 as uuidv4 } from 'uuid'
import { pickUser } from "~/utils/formatter"
import { WEBSITE_DOMAIN } from "~/utils/constants"
import { Nodemailer } from "~/providers/NodeMaillerProvider"
import { JwtProvider } from "~/providers/JwtProvider"
import { env } from "~/config/environment"

const createNew = async (data) => {
    try {
        //kiem tra email da ton tai chua
        const existUser = await userModel.findOneByEmail(data.email)
        if (existUser) {
            throw new ApiError(StatusCodes.CONFLICT, 'Email already exists!')
        }
        //tao data 
        const nameFromEmail = data.email.split('@')[0]
        const newUser = {
            email: data.email,
            password: bcryptjs.hashSync(data.password, 8),
            username: nameFromEmail,
            displayname: nameFromEmail,
            verifyToken: uuidv4()
        }
        const createdUser = await userModel.createNew(newUser)
        const getNewUser = await userModel.findOneById(createdUser.insertedId)

        //gui mail xac thuc tai khoan
        const verificationLink = `${WEBSITE_DOMAIN}/account/verification?email=${getNewUser.email}&token=${getNewUser.verifyToken}`
        const customSubject = "Please verify email before using our services"
        const htmlContent = `
        <h3>Here is your verification link : </h3>
        <h3>${verificationLink}</h3>
        <h3>Thankyou! </h3>
        `


        //goi toi provider gui mail 
        await Nodemailer.sendMail({
            to: getNewUser.email,
            subject: customSubject,
            html: htmlContent,
        });
        //return data ve controller
        return pickUser(getNewUser)
    } catch (error) {
        throw error
    }
}


const verifyAccount = async (data) => {
    try {
        const existUser = await userModel.findOneByEmail(data.email)
        if (!existUser) throw new ApiError(StatusCodes.NOT_FOUND, 'Account Notfound !')

        if (existUser.isActive) throw new ApiError(StatusCodes.NOT_ACCEPTABLE, ' Your account is already active !')

        if (data.token !== existUser.verifyToken) throw new ApiError(StatusCodes.NOT_ACCEPTABLE, 'Token is invalid !')

        const updateData = {
            isActive: true,
            verifyToken: null,
        }
        const updatedUser = await userModel.update(existUser._id, updateData)

        return pickUser(updatedUser)

    } catch (error) {
        throw error
    }
}
const login = async (data) => {
    try {
        const existUser = await userModel.findOneByEmail(data.email)
        if (!existUser) throw new ApiError(StatusCodes.NOT_FOUND, 'Account Notfound !')
        if (!existUser.isActive) throw new ApiError(StatusCodes.NOT_ACCEPTABLE, ' Your account is not already active !')
        if (!bcryptjs.compareSync(data.password, existUser.password)) {
            throw new ApiError(StatusCodes.NOT_ACCEPTABLE, ' Your email or password is incorrect !')
        }
        //tao thong tin
        const userInfo = {
            _id: existUser._id,
            email: existUser.email
        }
        //tao accessToken 
        const accessToken = await JwtProvider.generateToken(
            userInfo,
            env.ACCESS_TOKEN_SECRET,
            env.ACCESS_TOKEN_LIFE
            // 5
        )
        //tao refreshToken 
        const refreshToken = await JwtProvider.generateToken(
            userInfo,
            env.REFRESH_TOKEN_SECRET,
            env.REFRESH_TOKEN_LIFE
            // 15
        )

        return {
            accessToken, refreshToken, ...pickUser(existUser)
        }
    } catch (error) {
        throw error
    }
}

const refreshToken = async (data) => {
    try {
        //giai ma refresh token
        const refreshTokenDecoded = await JwtProvider.verifyToken(data, env.REFRESH_TOKEN_SECRET)

        //tao thong tin
        const userInfo = {
            _id: refreshTokenDecoded._id,
            email: refreshTokenDecoded.email
        }
        //tao accessToken 
        const accessToken = await JwtProvider.generateToken(
            userInfo,
            env.ACCESS_TOKEN_SECRET,
            env.ACCESS_TOKEN_LIFE
            // 5
        )

        return {
            accessToken
        }
    } catch (error) {
        throw error
    }
}
export const userService = {
    createNew,
    verifyAccount,
    login,
    refreshToken
}