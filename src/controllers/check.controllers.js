import mongoose from "mongoose"
import {ApiError} from "../utils/ApiError.js"
import {ApiResponse} from "../utils/ApiResponse.js"
import {asyncHandler} from "../utils/asyncHandler.js"


const healthcheck = asyncHandler(async (req, res) => {

    //check db connection 
    const dbStatus=mongoose.connection.readyState===1?"connected":"disconnected";

    const heathdata={
        status:"OK",
        message:"Server is healthy",
        database:dbStatus,
        timestamp:new Date().toISOString(),
    };

   return res.status(200).json(
    new ApiResponse(200,"healthcheck successfull!!!,heathdata"))
})

export {
    healthcheck
    }