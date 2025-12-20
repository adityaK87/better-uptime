import { Router } from "express";
import { signup, signin } from "../controllers/user.controller";
import { asyncHandler } from "../utils/async-handler";

const userRouter = Router();

userRouter.post("/signup", asyncHandler(signup));
userRouter.post("/signin", asyncHandler(signin));

export default userRouter;
