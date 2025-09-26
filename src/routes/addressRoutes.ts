import { Router } from "express";
import { addAddress, getAddresses } from "../controllers/addAddressController";


const router=Router();


router.post("/add-address",addAddress);
router.get("/get-address",getAddresses);


export default router;