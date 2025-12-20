import { asyncHandler } from "./../utils/async-handler";
import { Router } from "express";
import { createWebsite, getWebsite } from "../controllers/website.controller";

const websiteRouter = Router();

websiteRouter.post("/website", asyncHandler(createWebsite));
websiteRouter.post("/:websiteId", asyncHandler(getWebsite));

export default websiteRouter;
