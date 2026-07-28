import { Router } from "express";
import {
    getAllVideos,
    publishAVideo,
    getVideoById,
    updateVideo,
    deleteVideo,
    togglePublishStatus
} from "../controllers/video.controllers.js";
import {upload} from "../middlewares/multer.middlewares.js";
import { verifyJWT } from "../middlewares/auth_middlewares.js";



const router = Router()

router.route("/").get(verifyJWT, getAllVideos)
router.route("/").post(verifyJWT, upload.fields([{ name: "video", maxCount: 1 }, { name: "thumbnail", maxCount: 1 }]), publishAVideo)
router.route("/:videoId").get(verifyJWT, getVideoById)
router.route("/:videoId").patch(verifyJWT, upload.single("thumbnail"), updateVideo)
router.route("/:videoId").delete(verifyJWT, deleteVideo)
router.route("/:videoId/toggle-publish").patch(verifyJWT, togglePublishStatus)

export default router;