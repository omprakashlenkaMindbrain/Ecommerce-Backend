import { connection } from "../config/db";

export const createAddressTable = () => {
    const query = `
        CREATE TABLE IF NOT EXISTS addresses (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) NOT NULL,       
        name VARCHAR(100) NOT NULL,           
        phone VARCHAR(20) NOT NULL,           
        fulladdress TEXT NOT NULL,            
        type ENUM('Home', 'Work', 'Other') NOT NULL DEFAULT 'Home',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    `;

    connection.query(query, (err) => {
        if (err) {
            console.log("error occured duing the address creation...");
            return;
        }

        console.log("address table created...");
    });
}