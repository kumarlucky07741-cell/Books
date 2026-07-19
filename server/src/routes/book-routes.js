import {Router} from 'express';
import { handleAddBook,handleGetSngleBook,handleGetBooks,handleDeleteAllBook,handleEditBook ,handleDeleteIdBook } from '../controller/book-controller.js';
import {isAuthenticated} from "../middleware/auth-middleware.js"
const router=Router();
router.get("/get-all",isAuthenticated,(handleGetBooks));
router.get("/get/:id",isAuthenticated,(handleGetSngleBook));
router.post("/add-book",isAuthenticated,(handleAddBook));
router.put("/edit-book/:id",isAuthenticated,(handleEditBook));
router.delete("/delete-book/:id",isAuthenticated,(handleDeleteIdBook));
router.delete("/delete-all-book",isAuthenticated,(handleDeleteAllBook));

 export default router;