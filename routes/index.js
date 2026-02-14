import express, { Router } from "express";
import testRoute from "./apis/testRoute.js";
import authRouter from "./apis/authRoute.js";

const router = Router();

router.use("/test", testRoute);

// apis
router.use("/auth", authRouter);

export default router;
