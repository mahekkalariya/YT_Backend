import { Router } from "express";
import {
  toggleSubscription,
  getUserChannelSubscribers,
  getSubscribedChannels,
} from "../controllers/subscription.controllers.js";
import {upload} from "../middlewares/multer.middlewares.js";
import { verifyJWT } from "../middlewares/auth_middlewares.js";



const router = Router()

router.route("/:channelId").post(verifyJWT, toggleSubscription)
router.route("/user/:subscriberId/channels").get(verifyJWT, getSubscribedChannels)
router.route("/channel/:channelId/subscribers").get(verifyJWT, getUserChannelSubscribers)

export default router;