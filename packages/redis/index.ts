import { createClient } from "redis";

// console.log("Redis Client File Executed.....");

type WebsiteEventType = {
	id: string;
	url: string;
};

type MessageType = {
	id: string;
	message: WebsiteEventType;
};

type StreamReadGroupResponse = {
	name: string;
	messages: MessageType[];
}[];

const STREAM_NAME = "betteruptime:website";

const client = await createClient({})
	.on("error", (err) => console.log("Redis Connection Error:", err))
	.connect();

await client.ping();

// For Debugging the redis server is coming from
// console.log(client.options.socket);
// console.log("REDIS_URL =", process.env.REDIS_URL);
// const info = await client.info("server");
// console.log(info);

async function xAdd({ url, id }: WebsiteEventType) {
	return await client.xAdd(STREAM_NAME, "*", {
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

export async function xReadGroup(
	consumerGroup: string,
	workerId: string
): Promise<MessageType[] | undefined> {
	console.log(consumerGroup, "Consumer Group");
	const res = (await client.xReadGroup(
		consumerGroup,
		workerId,
		{
			key: STREAM_NAME,
			id: ">",
		},
		{
			COUNT: 5,
		}
	)) as StreamReadGroupResponse;

	console.log(res);

	const messages = res?.[0]?.messages;

	return messages;
}

//
async function xAck(consumerGroup: string, eventId: string) {
	await client.xAck(STREAM_NAME, consumerGroup, eventId);
}

export async function xAckBulk(consumerGroup: string, eventIds: string[]) {
	eventIds.map((eventId) => xAck(consumerGroup, eventId));
}
