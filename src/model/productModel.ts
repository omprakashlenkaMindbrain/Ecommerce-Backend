import { connection } from "../config/db";


export const createPoductTable = () => {
    const query = `
        CREATE TABLE IF NOT EXISTS product (
        id INT AUTO_INCREMENT PRIMARY KEY,
        category VARCHAR(50) NOT NULL,
        name VARCHAR(100) NOT NULL,
        details TEXT NOT NULL,
        price DECIMAL(10,2) NOT NULL,
        image_url VARCHAR(255),
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    );
    `;
    connection.query(query, (err) => {
        if (err) {
            console.log("error during the product table creation...");
            return;
        }

        console.log("product table created successfully...");
    });
}