import { prismaClient } from "../db/index.js";

async function main() {
	const data = await prismaClient.website.createMany({
		data: [
			{ url: "https://example.com" },
			{ url: "https://another-example.com" },
		],
	});

	console.log("Seed data inserted:", data);

	const fetchedData = await prismaClient.website.findMany();
	console.log("Fetched data:", fetchedData);
}

main()
	.then(async () => {
		await prismaClient.$disconnect();
	})
	.catch(async (e) => {
		console.error(e);
		await prismaClient.$disconnect();
		process.exit(1);
	});
