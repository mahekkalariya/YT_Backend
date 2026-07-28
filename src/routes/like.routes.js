import { Router } from "express";
import {
  toggleCommentLike,
  toggleTweetLike,
  toggleVideoLike,
  getLikedVideos,
} from "../controllers/like.controllers.js";
import {upload} from "../middlewares/multer.middlewares.js";
import { verifyJWT } from "../middlewares/auth_middlewares.js";



const router =Router()

router.route("/comment/:commentId").post(verifyJWT, toggleCommentLike)
router.route("/tweet/:tweetId").post(verifyJWT, toggleTweetLike)
router.route("/video/:videoId").post(verifyJWT, toggleVideoLike)
router.route("/videos").get(verifyJWT, getLikedVideos)


export default router;