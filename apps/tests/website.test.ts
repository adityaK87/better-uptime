import axios from "axios";
import { beforeAll, describe, expect, it } from "bun:test";
import { BACKEND_BASE_URL } from "./config";
import { createUser } from "./utils/createUser";

describe("Website tests", () => {
	let token: string, id: string;

	beforeAll(async () => {
		const user = await createUser();
		token = user.token;
		id = user.token;
	});

	it("should not create a website entry in the database if url is not provided", async () => {
		try {
			await axios.post(`${BACKEND_BASE_URL}/website`, {});

			expect(false, "Request should have failed because data is missing");
		} catch (error: any) {}
	});

	it("should create a website entry in the database", async () => {
		const response = await axios.post(
			`${BACKEND_BASE_URL}/website`,
			{
				url: "https://google.com",
			},
			{
				headers: {
					token: `Bearer ${token}`,
				},
			}
		);
		expect(response.status).toBe(201);
		expect(response.data.id).not.toBeNull();
	});
});
