import { connection } from "../config/db";

export const createUserTable = () => {
  const query = `
    CREATE TABLE IF NOT EXISTS UserAuth (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL
    );
  `;
  connection.query(query, (err) => {
    if (err) {
      console.error("Error creating UserAuth table:", err.message);
    } else {
      console.log("UserAuth table ready...");
    }
  });
};
