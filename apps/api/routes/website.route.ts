import { Router } from "express";
import { createWebsite, getWebsite } from "../controllers/website.controller";

const websiteRouter = Router();

websiteRouter.post("/website", createWebsite);

websiteRouter.post("/:websiteId", getWebsite);

export default websiteRouter;
