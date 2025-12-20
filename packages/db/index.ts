import dotenv from "dotenv";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/prisma/client";

dotenv.config({ path: "../../.env" });

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
	throw new Error(
		"❌ DATABASE_URL is not defined. Ensure env vars are injected at runtime."
	);
}

const globalForPrisma = globalThis as unknown as {
	prisma?: PrismaClient;
};

const adapter = new PrismaPg({
	connectionString: DATABASE_URL,
});

export const prismaClient =
	globalForPrisma.prisma ??
	new PrismaClient({
		adapter,
		log:
			process.env.NODE_ENV === "development"
				? ["query", "warn", "error"]
				: ["error"],
	});

/**
 * 5️⃣ Cache Prisma client in dev
 */
if (process.env.NODE_ENV !== "production") {
	globalForPrisma.prisma = prismaClient;
}
