import { Router } from "express";
import {
    createPlaylist,
    getUserPlaylists,
    getPlaylistById,
    addVideoToPlaylist,
    removeVideoFromPlaylist,
    deletePlaylist,
    updatePlaylist
} from "../controllers/playlist.controllers.js";
import {upload} from "../middlewares/multer.middlewares.js";
import { verifyJWT } from "../middlewares/auth_middlewares.js";



const router = Router()

router.route("/").post(verifyJWT,createPlaylist)
router.route("/user").get(verifyJWT,getUserPlaylists)
router.route("/playlistId").get(verifyJWT,getPlaylistById)
router.route("/playlistId-video").post(verifyJWT,addVideoToPlaylist)
router.route("/playlistId-video").delete(verifyJWT,removeVideoFromPlaylist)
router.route("/playlistId").delete(verifyJWT,deletePlaylist)
router.route("/playlistId").post(verifyJWT,updatePlaylist)

export default router;