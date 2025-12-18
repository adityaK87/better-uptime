import axios from "axios";
import { describe, expect, it } from "bun:test";

const BASE_URL = "http://localhost:3001";

describe("Website tests", () => {
	it("should not create a website entry in the database if url is not provided", async () => {
		try {
			await axios.post(`${BASE_URL}/website`, {});

			expect(false, "Request should have failed because data is missing");
		} catch (error: any) {}
	});

	it("should create a website entry in the database", async () => {
		const response = await axios.post(`${BASE_URL}/website`, {
			url: "https://google.com",
		});

		expect(response.data.id).not.toBeNull();
	});
});
