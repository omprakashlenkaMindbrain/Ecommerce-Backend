import bcrypt from "bcrypt";
import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { connection } from "../config/db";

const SEC_KEY = process.env.JWT_SECRET || "default_secret";

export const signup = async (req: Request, res: Response) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) return res.status(400).send("All fields required.");

    const hashedPassword = await bcrypt.hash(password, 10);

    const query = `INSERT INTO UserAuth (name, email, password) VALUES (?, ?, ?)`;
    connection.query(query, [name, email, hashedPassword], (err, result: any) => {
      if (err) return res.status(500).send("Database error...");
      res.status(201).json({ status: true, message: "User registered successfully", userId: result.insertId });
    });
  } catch (err) {
    res.status(500).send("Internal server error...");
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ status: false, message: "Fill all fields..." });

    const query = `SELECT id, name, email, password FROM UserAuth WHERE email = ? LIMIT 1`;
    connection.query(query, [email], async (err, result: any) => {
      if (err) return res.status(500).json({ status: false, message: "Database error..." });
      if (result.length === 0) return res.status(401).json({ status: false, message: "Invalid email or password..." });

      const user = result[0];
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) return res.status(401).json({ status: false, message: "Invalid email or password..." });

      const token = jwt.sign({ id: user.id, name: user.name, email: user.email }, SEC_KEY, { expiresIn: "1h" });

      res.status(200).json({ status: true, message: "Login successful", token, user: { id: user.id, name: user.name, email: user.email } });
    });
  } catch (err) {
    res.status(500).json({ status: false, message: "Internal server error..." });
  }
};

export const getLoggedInUser = (req: Request, res: Response) => {
  try {
    const decode: any = req.body.user; // from middleware
    const email = decode.email;

    const query = `SELECT name, email FROM UserAuth WHERE email = ?`;
    connection.query(query, [email], (err, result) => {
      if (err) return res.status(500).json({ status: false, message: "Database find error..." });
      res.status(200).json({ status: true, message: "User found successfully", result });
    });
  } catch (err) {
    res.status(500).json({ status: false, message: "Internal server error..." });
  }
};
