import { createClient } from "redis";

type WebsiteEventType = {
	id: string;
	url: string;
};

const client = await createClient({})
	.on("error", (err) => console.log("Redis Connection Error:", err))
	.connect();

await client.ping();

console.log(client.options.socket);

// For Debugging the redis server is coming from
// console.log("REDIS_URL =", process.env.REDIS_URL);
// const info = await client.info("server");
// console.log(info);

async function xAdd({ url, id }: WebsiteEventType) {
	return await client.xAdd("betteruptime:website", "*", {
		id,
		url,
	});
}

export async function XAddBulk(websites: WebsiteEventType[]) {
	for (let i = 0; i < websites.length; i++) {
		const res = await xAdd({
			id: websites[i]?.id!,
			url: websites[i]?.url!,
		});
		console.log(res);
	}
}
