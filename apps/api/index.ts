import "dotenv/config";
import express from "express";
import { prismaClient } from "@repo/db/client";

const app = express();
app.use(express.json());

app.post("/website", async (req, res) => {
	const { url } = req.body;

	if (!url && url.length === 0) {
		res.status(411).json({ error: "URL is required" });
		return;
	}

	const website = await prismaClient.website.create({
		data: { url },
	});

	if (!website) {
		res.status(500).json({ error: "Failed to create website" });
		return;
	}

	res.status(201).json({ id: website.id });
});

app.get("/status/:websiteId", (req, res) => {});

const PORT = process.env.SERVER_PORT || 3001;
app.listen(PORT, () => {
	console.log(`API server is running on port ${PORT}`);
});
