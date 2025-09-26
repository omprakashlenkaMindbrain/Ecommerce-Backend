import app from "./app";
import { createAddressTable } from "./model/addressModel";
import { createPoductTable } from "./model/productModel";
import { createUserTable } from "./model/userModel";


const PORT=process.env.PORT;

createUserTable();
createPoductTable();
createAddressTable();

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
