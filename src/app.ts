import cors from "cors";
import type { Request, Response } from "express";
import express from "express";
import authRoutes from "./routes/authRoutes";

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (_req: Request, res: Response) => {
  res.status(200).send("Server is running...");
});

app.use("/auth", authRoutes);

export default app;
