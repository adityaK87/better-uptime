import "dotenv/config";
import express from "express";

import userRouter from "./routes/user.route";

const app = express();
app.use(express.json());

app.use("/user", userRouter); // Assuming userRouter is defined elsewhere

const PORT = process.env.SERVER_PORT || 3001;
app.listen(PORT, () => {
	console.log(`API server is running on port ${PORT}`);
});
