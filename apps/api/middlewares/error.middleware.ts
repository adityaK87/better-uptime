import type { Request, Response, NextFunction } from "express";

// Global error handling middleware
const errorHandler = (
	err: any,
	req: Request,
	res: Response,
	next: NextFunction
) => {
	console.log("Error Handler Invoked");
	console.error(err); // Log the error for debugging

	// Determine the status code
	const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

	// Respond with a JSON object
	res.status(statusCode).json({
		success: false,
		message: err.message || "An unexpected error occurred",
		stack: process.env.NODE_ENV === "production" ? null : err.stack, // Optional: hide stack in production
	});
};

export default errorHandler;
