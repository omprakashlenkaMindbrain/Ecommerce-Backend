import { Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { connection } from "../config/db";

const SEC_KEY = process.env.JWT_SECRET || "";

// ➡️ Add Address
export const addAddress = async (req: Request, res: Response) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({ status: false, message: "Unauthorized" });
    }

    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, SEC_KEY) as JwtPayload;
    const email = decoded?.email;

    if (!email) {
      return res.status(403).json({ status: false, message: "Invalid token" });
    }

    const { name, phone, fulladdress, type } = req.body;
    if (!name || !phone || !fulladdress || !type) {
      return res.status(400).json({ status: false, message: "Missing fields" });
    }

    const query = `
      INSERT INTO addresses (email, name, phone, fulladdress, type)
      VALUES (?, ?, ?, ?, ?)
    `;

    connection.query(
      query,
      [email, name, phone, fulladdress, type],
      (err) => {
        if (err) {
          console.error("SQL Error:", err);
          return res.status(500).json({ status: false, message: "DB Error" });
        }

        return res.status(201).json({
          status: true,
          message: "Address added",
          data: {email, name, phone, fulladdress, type },
        });
      }
    );
  } catch (err: any) {
    console.error("addAddress error:", err.message);
    return res.status(500).json({ status: false, message: "Internal error" });
  }
};

// ➡️ Get User Addresses
export const getAddresses = async (req: Request, res: Response) => {
  try {
    const header = req.headers.authorization;
    if (!header || !header.startsWith("Bearer ")) {
      return res.status(401).json({ status: false, message: "Unauthorized" });
    }

    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, SEC_KEY) as JwtPayload;
    const email = decoded?.email;

    if (!email) {
      return res.status(403).json({ status: false, message: "Invalid token" });
    }

    const query = `SELECT id, name, phone, fulladdress, type FROM addresses WHERE email = ?`;

    connection.query(query, [email], (err, results) => {
      if (err) {
        console.error("SQL Error:", err);
        return res.status(500).json({ status: false, message: "DB Error" });
      }

      return res.status(200).json({ status: true, data: results });
    });
  } catch (err: any) {
    console.error("getAddresses error:", err.message);
    return res.status(500).json({ status: false, message: "Internal error" });
  }
};
