import app from "./app";
import { createUserTable } from "./model/userModel";


const PORT=process.env.PORT;

createUserTable();

app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
