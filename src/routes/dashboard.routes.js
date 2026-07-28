import { Router } from "express";
import {
    getChannelStats,
    getChannelVideos
} from "../controllers/dashboard.controllers.js";
import {upload} from "../middlewares/multer.middlewares.js";
import { verifyJWT } from "../middlewares/auth_middlewares.js";



const router = Router()

// Routes for specific channel
router.route("/:channelId/stats").get(verifyJWT, getChannelStats);
router.route("/:channelId/videos").get(verifyJWT, getChannelVideos);

// Routes for logged-in user (channelId inferred from token)
router.route("/stats").get(verifyJWT, getChannelStats);
router.route("/videos").get(verifyJWT, getChannelVideos);

export default router;