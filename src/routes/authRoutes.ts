import { Router } from "express";
import { getLoggedInUser, login, signup } from "../controllers/authController";
import { verifyToken } from "../middlewares/authMiddleware";

const router = Router();

router.post("/signup", signup);
router.post("/login", login);
router.get("/loggedin-user", verifyToken, getLoggedInUser);

export default router;
