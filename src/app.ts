import cors from "cors";
import type { Request, Response } from "express";
import express from "express";
import addressRoutes from "./routes/addressRoutes";
import authRoutes from "./routes/authRoutes";
import productRoutes from "./routes/productRoutes";

const app = express();

app.use(cors());
app.use(express.json());

// Test route
app.get("/", (_req: Request, res: Response) => {
  res.status(200).send("Server is running...");
});

app.use("/auth", authRoutes);
app.use("/admin",productRoutes);
app.use("/address",addressRoutes);


export default app;
