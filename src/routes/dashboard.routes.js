import { Router } from "express";
import {
    getChannelStats,
    getChannelVideos
} from "../controllers/dashboard.controllers.js";
import {upload} from "../middlewares/multer.middlewares.js";
import { verifyJWT } from "../middlewares/auth_middlewares.js";



const router = Router()

router.route("/channelId-stats").get(verifyJWT,getChannelStats)
router.route("/channelId-videos").get(verifyJWT,getChannelVideos)

export default router;