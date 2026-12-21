import express from "express"
import {createTransaction, deleteTransaction, getTransactionByUserId, getUserSummary} from "../controllers/transactionController.js"


const router = express.Router();

router.get("/:user_id", getTransactionByUserId);

router.post("/", createTransaction);

router.delete("/:id", deleteTransaction);

router.get("/summary/:user_id", getUserSummary);


export default router