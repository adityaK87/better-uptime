import { prismaClient } from "@repo/db/client";
import axios from "axios";
import { REGION_ID } from "./config";

export async function fetchWebsite(url: string, id: string) {
	return new Promise<void>((resolve, reject) => {
		const startTime = Date.now();
		axios
			.get(url)
			.then(async () => {
				await prismaClient.websiteTick.create({
					data: {
						response_time_ms: Date.now() - startTime,
						website_id: id,
						status: "UP",
						region_id: REGION_ID,
						created_at: new Date(),
					},
				});
				resolve();
			})
			.catch(async () => {
				await prismaClient.websiteTick.create({
					data: {
						response_time_ms: Date.now() - startTime,
						website_id: id,
						status: "DOWN",
						region_id: REGION_ID,
						created_at: new Date(),
					},
				});
				resolve();
			});
	});
}
