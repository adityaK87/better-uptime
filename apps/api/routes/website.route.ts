import { Router } from "express";
import { createWebsite, getWebsite } from "../controllers/website.controller";

const websiteRouter = Router();

websiteRouter.post("/Website", createWebsite);

websiteRouter.post("/Website/:websiteId", getWebsite);

export default websiteRouter;
