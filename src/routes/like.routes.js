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

router.route("/commentId").post(verifyJWT,toggleCommentLike)
router.route("/tweetId").post(verifyJWT,toggleTweetLike)
router.routes("/videoId").post(verifyJWT,toggleVideoLike)
router.routes("/videos").get(verifyJWT,getLikedVideos )


export default router;