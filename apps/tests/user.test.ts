import axios from "axios";
import { describe, expect, it } from "bun:test";
import { BACKEND_BASE_URL } from "./config";

const userName = Math.random().toString();

describe("Sign up endpoints ", () => {
	it("should not able to sign up, if body is not correct", async () => {
		try {
			await axios.post(`${BACKEND_BASE_URL}/user/signup`, {
				email: userName,
				password: "random username",
			});
			expect(false, "Control should not reach over here !!");
		} catch (error) {
			console.log(error);
		}
	});

	it("should  able to sign up, if body is correct", async () => {
		const res = await axios.post(`${BACKEND_BASE_URL}/user/signup`, {
			username: userName,
			password: "random username",
		});

		expect(res.status).toBe(201);
		expect(res.data.token).toBeDefined();
	});
});

describe("Sign in endpoints ", () => {
	it("should not able to sign in, if body is not correct", async () => {
		try {
			await axios.post(`${BACKEND_BASE_URL}/user/signin`, {
				email: userName,
				password: "random username",
			});
			expect(false, "Control should not reach over here !!");
		} catch (error) {
			console.log(error);
		}
	});

	it("should  able to sign in, if body is correct", async () => {
		const res = await axios.post(`${BACKEND_BASE_URL}/user/signin`, {
			username: userName,
			password: "random username",
		});

		expect(res.status).toBe(200);
		expect(res.data.token).toBeDefined();
	});
});
