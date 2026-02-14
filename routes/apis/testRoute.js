import { Router } from "express";
import { testHome } from "../../controllers/apis/testController.js";

// router object
const router = Router();

router.get("/", testHome);

export default router;
