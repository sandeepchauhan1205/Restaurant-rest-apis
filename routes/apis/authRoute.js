import { Router } from "express";
import { registerController } from "../../controllers/apis/authController.js";

const authRouter = Router();

// register
authRouter.post("/register", registerController);

export default authRouter;
