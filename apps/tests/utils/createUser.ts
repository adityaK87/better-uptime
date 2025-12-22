import axios from "axios";
import { BACKEND_BASE_URL } from "../config";

export async function createUser(): Promise<{ id: string; token: string }> {
	const USER_NAME = Math.random().toString();
	const res = await axios.post(`${BACKEND_BASE_URL}/user/signup`, {
		username: USER_NAME,
		password: "121312312321",
	});

	const signInRes = await axios.post(`${BACKEND_BASE_URL}/user/signin`, {
		username: USER_NAME,
		password: "121312312321",
	});

	return {
		id: res.data.id,
		token: signInRes.data.token,
	};
}
