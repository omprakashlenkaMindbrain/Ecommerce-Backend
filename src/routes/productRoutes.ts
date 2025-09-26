import { Router } from "express";
import { AddProduct, DeleteProduct } from "../controllers/cartProductController";


const router=Router();



router.post("/add-product",AddProduct);
router.delete("/delete-product",DeleteProduct);



export default router;