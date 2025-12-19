import jwt, { type JwtPayload } from "jsonwebtoken";
import type { Request, Response, NextFunction } from "express";

declare global {
	namespace Express {
		interface Request {
			userId: string;
		}
	}
}

export const authMiddleware = (
	req: Request,
	res: Response,
	next: NextFunction
) => {
	try {
		const authHeader = req.headers.token;

		if (!authHeader || authHeader) {
			res.status(401).json({ message: "No token provided" });
			return;
		}

		if (!authHeader.startsWith("Bearer ")) {
			res.status(401).json({ message: "Invalid token format" });
			return;
		}

		const token = authHeader.split(" ")[1];
		if (!token) {
			res.status(401).json({ message: "No token provided" });
			return;
		}

		const decoded = jwt.verify(
			token,
			process.env.JWT_PASSWORD as string
		) as JwtPayload;

		if (!decoded.userId) {
			res.status(401).json({ message: "Invalid token" });
			return;
		}

		req.userId = decoded.userId;
		next();
	} catch (error) {
		res.status(500).json({ message: "Server Error" });
	}
};
