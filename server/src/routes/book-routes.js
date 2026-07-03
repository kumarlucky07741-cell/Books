import {Router} from 'express';
import { handleAddBook,handleGetBooks } from '../controller/book-controller.js';
const router=Router();
router.get("/get-all",(handleGetBooks));
 router.post("/add-book",(handleAddBook));
 export default router;