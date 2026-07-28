import { Router } from "express";
import {getVideoComments,
    addComment,
    updateComment,
    deleteComment

} from "../controllers/comment.controllers.js";
import {upload} from "../middlewares/multer.middlewares.js";
import { verifyJWT } from "../middlewares/auth_middlewares.js";


const router = Router()

router.route("/video/:videoId").get(verifyJWT, getVideoComments)
router.route("/video/:videoId").post(verifyJWT, addComment)
router.route("/:commentId").put(verifyJWT, updateComment)
router.route("/:commentId").delete(verifyJWT, deleteComment)

export default router;



