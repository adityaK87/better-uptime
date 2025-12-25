import { prismaClient } from "@repo/db/client";
import { XAddBulk } from "@repo/redis/client";

async function main() {
	const websitesToTrack = await prismaClient.website.findMany({
		select: {
			id: true,
			url: true,
		},
	});

	console.log(websitesToTrack.length);

	XAddBulk(websitesToTrack);
}

main();

setInterval(main, 3 * 60 * 1000);
