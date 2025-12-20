import dotenv from "dotenv";
import express from "express";

dotenv.config({ path: "../../.env" });
console.log("JWT_PASSWORD:", process.env.JWT_PASSWORD);
console.log("JWT_PASSWORD:", process.env.DATABASE_URL);

import userRouter from "./routes/user.route";
import websiteRouter from "./routes/website.route";
import { authMiddleware } from "./middlewares/auth.middleware";

const app = express();
app.use(express.json());

app.use("/user", userRouter); // Assuming userRouter is defined elsewhere
app.use("/website", authMiddleware, websiteRouter);

const PORT = process.env.SERVER_PORT || 3001;
app.listen(PORT, () => {
	console.log(`API server is running on port ${PORT}`);
});
