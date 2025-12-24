import { Router } from "express";
import {
    healthcheck
} from "../controllers/check.controllers.js";
import {upload} from "../middlewares/multer.middlewares.js";
import { verifyJWT } from "../middlewares/auth_middlewares.js";


const router = Router()

router.route("/healthcheck").get(verifyJWT,healthcheck)

export default router;