import { asyncHandler } from "./../utils/async-handler";
import { Router } from "express";
import {
	createWebsite,
	getWebsite,
	getUserWebsites,
} from "../controllers/website.controller";

const websiteRouter = Router();

websiteRouter.post("/", asyncHandler(createWebsite));

websiteRouter.get("/:websiteId", asyncHandler(getWebsite));

websiteRouter.get("/", asyncHandler(getUserWebsites));

export default websiteRouter;
