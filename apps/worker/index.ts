import { xReadGroup, xAckBulk } from "@repo/redis/client";
import { fetchWebsite } from "./fetchWebsite";
import { REGION_ID, WORKER_ID } from "./config";

async function main() {
	while (true) {
		// Read from the redis-stream
		const response = await xReadGroup(REGION_ID, WORKER_ID);

		console.log(response);

		if (!response) {
			continue;
		}

		//Process the website and store the result in the DB
		// TODO :=> it should be routed through  a queue in the bulk DB request

		const promises = response.map(({ message }) =>
			fetchWebsite(message.url, message.id)
		);

		Promise.all(promises);
		console.log(promises.length);

		//ack back to the queue that this event has been processed
		xAckBulk(
			REGION_ID,
			response.map(({ id }) => id)
		);
	}
}

main();
