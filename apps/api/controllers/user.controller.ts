import { prismaClient } from "@repo/db/client";
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";

export const signup = async (req: Request, res: Response) => {
	const { username, password } = req.body;
	// validate the inputs
	// check if user already exists in the database
	// if exists, return error response
	// Genearate hashed password
	// Store user in the database
	// sign a JWT token to the userId
	// return success response with token

	if (
		!username ||
		!password ||
		username.trim() === "" ||
		password.trim() === ""
	) {
		res.status(400).json({
			message: "Username and password are required",
		});
		return;
	}
	throw new Error("dsdsds");
};

export const signin = async (req: Request, res: Response) => {
	const { username, password } = req.body;
	if (
		!username ||
		!password ||
		username.trim() === "" ||
		password.trim() === ""
	) {
		res.status(400).json({
			message: "Username and password are required",
		});
		return;
	}

	const user = await prismaClient.user.findUnique({
		where: { username },
	});

	if (!user) {
		res.status(404).json({
			message: "User not found, Please signup first",
		});
		return;
	}

	const isValidPassword = await Bun.password.verify(password, user.password);

	if (!isValidPassword) {
		res.status(401).json({
			message: "Invalid credentials",
		});
		return;
	}

	if (!process.env.JWT_PASSWORD) {
		throw new Error("JWT secret not configured");
	}

	const token = jwt.sign(
		{ userId: user.id },
		process.env.JWT_PASSWORD as string
	);

	res.status(200).json({
		message: "Signin successful",
		token,
	});
};
