import {Router} from 'express';
import { handleAddBook,handleGetSngleBook,handleGetBooks,handleDeleteAllBook,handleEditBook ,handleDeleteIdBook } from '../controller/book-controller.js';
const router=Router();
router.get("/get-all",(handleGetBooks));
router.get("/get/:id",(handleGetSngleBook));
router.post("/add-book",(handleAddBook));
router.put("/edit-book/:id",(handleEditBook));
router.delete("/delete-book/:id",(handleDeleteIdBook));
router.delete("/delete-all-book",(handleDeleteAllBook));

 export default router;