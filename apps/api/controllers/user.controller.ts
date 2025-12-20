import { prismaClient } from "@repo/db/client";
import type { Request, Response } from "express";
import jwt from "jsonwebtoken";

export const signup = async (req: Request, res: Response) => {
	try {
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

		const userExists = await prismaClient.user.findUnique({
			where: { username },
		});

		console.log(username, password);

		if (userExists) {
			res.status(409).json({
				message: "User already exists",
			});
			return;
		}

		const hashedPassword = await Bun.password.hash(password, {
			algorithm: "bcrypt",
		});
		console.log(hashedPassword);

		const newUser = await prismaClient.user.create({
			data: {
				username,
				password: hashedPassword,
			},
		});

		if (!newUser) {
			res.status(500).json({
				message: "Error creating user",
			});
			return;
		}

		if (!process.env.JWT_PASSWORD) {
			throw new Error("JWT secret not configured");
		}

		const token = jwt.sign(
			{ userId: newUser.id },
			process.env.JWT_PASSWORD as string
		);

		res.status(201).json({
			message: "User created successfully",
			token,
		});
	} catch (error) {
		res.status(500).json({
			message: "Internal server error",
			error: error instanceof Error ? error.message : undefined,
		});
	}
};

export const signin = async (req: Request, res: Response) => {
	try {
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

		const isValidPassword = await Bun.password.verify(
			password,
			user.password
		);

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
	} catch (error) {
		res.status(500).json({
			message: "Internal server error",
			error: error instanceof Error ? error.message : undefined,
		});
	}
};
