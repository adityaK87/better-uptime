import { prismaClient } from "@repo/db/client";
import type { Request, Response } from "express";

export const createWebsite = async (req: Request, res: Response) => {
	try {
		const { url } = req.body;
		// validate inputs

		if (!url || url.trim() === "") {
			res.status(400).json({ message: "URL is required" });
			return;
		}

		const website = await prismaClient.website.create({
			data: {
				url,
				user_id: req.userId,
			},
		});

		if (!website) {
			res.status(500).json({ message: "Error creating website" });
			return;
		}

		res.status(201).json({
			message: "Website created successfully",
			id: website.id,
		});

		// store website in the database
		// return success response
	} catch (error) {}
};

export const getWebsite = async (req: Request, res: Response) => {
	try {
		const { websiteId } = req.params;
		if (!websiteId || websiteId.trim() === "") {
			res.status(400).json({ message: "Website ID is required" });
			return;
		}

		const website = await prismaClient.website.findUnique({
			where: { id: websiteId, user_id: req.userId },
		});

		if (!website) {
			res.status(404).json({ message: "Website not found" });
			return;
		}

		res.status(200).json({ website });
	} catch (error) {
		res.status(500).json({ message: "Server Error" });
	}
};
