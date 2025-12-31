import { prismaClient } from "@repo/db/client";
import type { Request, Response } from "express";

export const createWebsite = async (req: Request, res: Response) => {
	const { url } = req.body;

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
		res.status(404).json({ message: "Error creating website" });
		return;
	}

	res.status(201).json({
		message: "Website created successfully",
		id: website.id,
	});

	// store website in the database
	// return success response
};

export const getWebsite = async (req: Request, res: Response) => {
	const { websiteId } = req.params;
	if (!websiteId || websiteId.trim() === "") {
		res.status(400).json({ message: "Website ID is required" });
		return;
	}

	const website = await prismaClient.website.findUnique({
		where: { id: websiteId, user_id: req.userId },
		include: {
			ticks: {
				orderBy: [
					{
						response_time_ms: "desc",
					},
				],
				take: 10,
			},
		},
	});

	if (!website) {
		res.status(404).json({ message: "Website not found" });
		return;
	}

	res.status(200).json({
		id: website.id,
		userId: website.user_id,
		url: website.url,
	});
};

export const getUserWebsites = async (req: Request, res: Response) => {
	const websites = await prismaClient.website.findMany({
		where: {
			user_id: req.userId,
		},
	});

	if (websites.length == 0) {
		res.status(200).json({
			message: "You have no website yet, Add one!!",
		});
	}

	res.status(200).json({
		websites,
	});
};
