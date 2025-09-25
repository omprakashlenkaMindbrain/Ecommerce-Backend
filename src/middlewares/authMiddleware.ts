import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

const SEC_KEY = process.env.JWT_SECRET || "default accoding to u";

export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
    try {
        const headers = req.headers.authorization;
        if (!headers || !headers.startsWith("Bearer ")) {
            return res.status(401).json({ status: false, message: "Unauthorized" });
        }

        const token = headers.split(" ")[1];
        if (!token) return res.status(400).json({ status: false, message: "Token not provided" });

        const decode = jwt.verify(token, SEC_KEY);
        req.body.user = decode;
        next();
    } catch (err) {
        res.status(401).json({ status: false, message: "Invalid or expired token" });
    }
};
