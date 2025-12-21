import jwt from "jsonwebtoken";
interface TokenPayload {
	userId: string;
}

export const generateToken = ({ userId }: TokenPayload): string => {
	if (!process.env.JWT_PASSWORD) {
		throw new Error("JWT secret not configured");
	}

	return jwt.sign({ userId }, process.env.JWT_PASSWORD as string);
};
