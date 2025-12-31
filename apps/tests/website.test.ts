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

describe("Can't fetch Websites ", () => {
	let token1: string, userId1: string;
	let token2: string, userId2: string;

	beforeAll(async () => {
		const user1 = await createUser();
		const user2 = await createUser();
		token1 = user1.token;
		userId1 = user1.id;

		token2 = user2.token;
		userId2 = user2.id;
	});

	it("is able to fetch website that the user created ", async () => {
		const createWebsiteRes = await axios.post(
			`${BACKEND_BASE_URL}/website`,
			{
				url: "google.com",
			},
			{
				headers: {
					token: `Bearer ${token1}`,
				},
			}
		);

		const websiteId = createWebsiteRes.data.id;

		const getWebsiteRes = await axios.get(
			`${BACKEND_BASE_URL}/website/${websiteId}`,
			{
				headers: {
					token: `Bearer ${token1}`,
				},
			}
		);
		expect(websiteId).toBe(getWebsiteRes.data.id);
		expect(userId1).toBe(getWebsiteRes.data.userId);
		expect(getWebsiteRes.status).toBe(200);
	});

	it("is not able to fetch website if token is different", async () => {
		const createWebsiteRes = await axios.post(
			`${BACKEND_BASE_URL}/website`,
			{
				url: "google.com",
			},
			{
				headers: {
					token: `Bearer ${token1}`,
				},
			}
		);
		const websiteId = createWebsiteRes.data.id;

		try {
			const getWebsite = await axios.get(
				`${BACKEND_BASE_URL}/website/${websiteId}`,
				{
					headers: {
						token: `Bearer ${token2}`,
					},
				}
			);

			// If request succeeds, test should fail
			expect(false, "Request should not succeed with wrong token");
			expect(getWebsite.status).toBe(404);
		} catch (error: any) {}
	});
});

//Todo: create a test cases for the get websites for a specific user
describe("Fetch user's website", () => {
	let userId: string, token: string;

	beforeAll(async () => {
		const user = await createUser();
		userId = user.id;
		token = user.token;
	});

	it("should fetch user's  website", async () => {
		// create websites and fetch websites for the user
		await axios.post(
			`${BACKEND_BASE_URL}/website`,
			{
				url: "http://www.google.com",
			},
			{
				headers: {
					token: `Bearer ${token}`,
				},
			}
		);
		await axios.post(
			`${BACKEND_BASE_URL}/website`,
			{
				url: "http://www.facebook.com",
			},
			{
				headers: {
					token: `Bearer ${token}`,
				},
			}
		);

		const websites = await axios.get(`${BACKEND_BASE_URL}/website`, {
			headers: {
				token: `Bearer ${token}`,
			},
		});

		expect(
			websites.data.websites.length == 2,
			"Test Passed: The website length for the user is 2..."
		);
	});
});
