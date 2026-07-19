import {Router} from "express"
import { handleLogin, handleLogout, handleSignUp } from "../controller/auth-controller.js";
const router = Router();

router.post("/signUp",handleSignUp);
router.post("/login",handleLogin);
router.post("/logout",handleLogout);

export default router;