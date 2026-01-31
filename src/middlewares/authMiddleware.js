import { StatusCodes } from "http-status-codes"
import ApiError from "./ApiError"
import { JwtProvider } from "~/providers/JwtProvider"
import { env } from "~/config/environment"

const isAuthorized = async (req, res, next) => {
    const clientAccessToken = req.cookies?.accessToken
    if (!clientAccessToken) {
        next(new ApiError(StatusCodes.UNAUTHORIZED, "UNAUTHORIZED! (not token) "))
        return
    }
    try {
        const accessTokenDecoded = await JwtProvider.verifyToken(clientAccessToken, env.ACCESS_TOKEN_SECRET)
        req.jwtDecoded = accessTokenDecoded
        next()
    } catch (error) {
        if (error?.message?.includes('jwt expired')) {
            next(new ApiError(StatusCodes.GONE, "Need to refresh token"))
            return
        }

        next(new ApiError(StatusCodes.UNAUTHORIZED, "UNAUTHORIZED! "))
    }
}
export const authMiddleware = {
    isAuthorized
}